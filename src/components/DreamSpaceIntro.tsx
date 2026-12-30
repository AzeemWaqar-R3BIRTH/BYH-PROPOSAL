import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { ByhLogo, RexMediaLogo } from './BrandLockup';

interface DreamSpaceIntroProps {
  onComplete: () => void;
}

function playArchitecturalChord() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    // Warm architectural major ninth resonance (C4, G4, D5, E5)
    const freqs = [261.63, 392.0, 587.33, 659.25];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035 / (idx + 1), now + 0.18 + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + 2.4);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2600);
  } catch {
    // Ignore audio context blocks
  }
}

function createProceduralGrainTexture(baseHex: string, streakHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = streakHex;
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 64; i++) {
      const y = (i / 64) * 256;
      ctx.lineWidth = 1 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + Math.sin(i) * 6, 170, y - Math.cos(i) * 6, 256, y);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function DreamSpaceIntro({ onComplete }: DreamSpaceIntroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const triggerOpenRef = useRef<(() => void) | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [isOpening, setIsOpening] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setWebglUnavailable(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#101012');
    scene.fog = new THREE.FogExp2('#101012', 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const isPortrait = width / Math.max(height, 1) < 0.85;
    const baseCamZ = isPortrait ? 21.8 : 11.4;
    const baseCamY = isPortrait ? 3.8 : 3.05;

    const camera = new THREE.PerspectiveCamera(isPortrait ? 48 : 42, width / height, 0.1, 80);
    camera.position.set(0, baseCamY, baseCamZ);
    camera.lookAt(0, 0.72, 0);

    // Warm/Cool Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xd2dde8, 0x2a241d, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe4b5, 2.1);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8aa2b8, 0.75);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const hearthLight = new THREE.PointLight(0xffca6b, 1.8, 12, 1.8);
    hearthLight.position.set(0, 1.7, 0);
    scene.add(hearthLight);

    // Procedural textures for Wood & Travertine
    const woodTexture = createProceduralGrainTexture('#5C3D24', '#332011');
    const stoneTexture = createProceduralGrainTexture('#D7CEBF', '#B8AE9D');
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    woodTexture.anisotropy = maxAniso;
    stoneTexture.anisotropy = maxAniso;

    // Materials across the 4 B.Y.H World Material Divisions
    const travertineMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: stoneTexture,
      roughness: 0.72,
      metalness: 0.04,
    });
    const basaltFloorMat = new THREE.MeshStandardMaterial({
      color: 0x1b1b1e,
      roughness: 0.42,
      metalness: 0.12,
    });
    const walnutWoodMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: woodTexture,
      roughness: 0.68,
      metalness: 0.05,
    });
    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8942b,
      metalness: 0.92,
      roughness: 0.2,
      clearcoat: 0.35,
      anisotropy: 0.7,
    });
    const blackenedSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1e1f22,
      metalness: 0.82,
      roughness: 0.34,
    });
    const fibreglassArchMat = new THREE.MeshPhysicalMaterial({
      color: 0xefe9de,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.15,
    });
    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x9bb3ba,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.92,
      ior: 1.52,
      thickness: 0.3,
      depthWrite: false,
    });
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffdf99,
      emissive: 0xd99b26,
      emissiveIntensity: 1.35,
      roughness: 0.2,
    });

    // Contact shadow plane on floor
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 24, 128, 128, 124);
      grad.addColorStop(0, 'rgba(0,0,0,0.68)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowDiscTex = new THREE.CanvasTexture(shadowCanvas);
    shadowDiscTex.colorSpace = THREE.SRGBColorSpace;
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 11),
      new THREE.MeshBasicMaterial({
        map: shadowDiscTex,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.02;
    scene.add(contactShadow);

    // Master Pavilion Group
    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // 1. Stepped Architectural Plinth (Travertine + Gold Inlay + Basalt Deck)
    const lowerPlinth = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.22, 4.6), travertineMat);
    lowerPlinth.position.y = 0.11;
    lowerPlinth.receiveShadow = true;
    pavilion.add(lowerPlinth);

    const goldPlinthTrim = new THREE.Mesh(new THREE.BoxGeometry(5.55, 0.04, 4.35), brushedGoldMat);
    goldPlinthTrim.position.y = 0.24;
    pavilion.add(goldPlinthTrim);

    const interiorFloor = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.08, 3.9), basaltFloorMat);
    interiorFloor.position.y = 0.28;
    interiorFloor.receiveShadow = true;
    pavilion.add(interiorFloor);

    // 2. Corner Architectural Columns (Metal + Walnut Inlay)
    const columnPositions: [number, number][] = [
      [-2.3, -1.7],
      [2.3, -1.7],
      [-2.3, 1.7],
      [2.3, 1.7],
    ];
    columnPositions.forEach(([x, z]) => {
      const colGroup = new THREE.Group();
      colGroup.position.set(x, 0.32, z);
      const steelCore = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.35, 0.16), blackenedSteelMat);
      steelCore.position.y = 1.175;
      steelCore.castShadow = true;
      colGroup.add(steelCore);

      const woodFace = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.19), walnutWoodMat);
      woodFace.position.y = 1.18;
      colGroup.add(woodFace);

      const brassCollar = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.08, 0.21), brushedGoldMat);
      brassCollar.position.y = 2.32;
      colGroup.add(brassCollar);

      pavilion.add(colGroup);
    });

    // 3. Glass Side Walls (Glass Division)
    const leftGlassWall = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.15, 3.2), smokedGlassMat);
    leftGlassWall.position.set(-2.3, 1.42, 0);
    leftGlassWall.renderOrder = 2;
    pavilion.add(leftGlassWall);

    const rightGlassWall = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.15, 3.2), smokedGlassMat);
    rightGlassWall.position.set(2.3, 1.42, 0);
    rightGlassWall.renderOrder = 2;
    pavilion.add(rightGlassWall);

    // 4. Sculpted Interior Dream Space Centerpiece (Wood Table + Fibreglass Organic Arch + Pendant)
    const interiorGroup = new THREE.Group();
    interiorGroup.position.set(0, 0.32, 0);
    pavilion.add(interiorGroup);

    // Walnut Bespoke Table
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.96), walnutWoodMat);
    tableTop.position.y = 0.68;
    tableTop.castShadow = true;
    interiorGroup.add(tableTop);

    const tableBaseLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.64, 18), brushedGoldMat);
    tableBaseLeft.position.set(-0.52, 0.32, 0);
    interiorGroup.add(tableBaseLeft);

    const tableBaseRight = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.64, 18), brushedGoldMat);
    tableBaseRight.position.set(0.52, 0.32, 0);
    interiorGroup.add(tableBaseRight);

    // Sculpted Fibreglass Feature Arch behind table
    const archCurve = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.09, 16, 48, Math.PI),
      fibreglassArchMat,
    );
    archCurve.position.set(0, 0.55, -0.95);
    archCurve.castShadow = true;
    interiorGroup.add(archCurve);

    const archPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.28), walnutWoodMat);
    archPlinth.position.set(0, 0.275, -0.95);
    interiorGroup.add(archPlinth);

    // Warm Brass Pendant Luminaire
    const pendantStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 10), brushedGoldMat);
    pendantStem.position.set(0, 1.95, 0);
    interiorGroup.add(pendantStem);

    const pendantRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.025, 12, 36), brushedGoldMat);
    pendantRing.rotation.x = Math.PI / 2;
    pendantRing.position.set(0, 1.62, 0);
    interiorGroup.add(pendantRing);

    const pendantGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.02, 24), windowGlowMat);
    pendantGlow.position.set(0, 1.61, 0);
    interiorGroup.add(pendantGlow);

    // 5. Front Kinetic Louver Doors (Metal + Wood slats that swing open on activation)
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-2.22, 0.32, 1.7);
    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(2.22, 0.32, 1.7);
    pavilion.add(leftDoorPivot, rightDoorPivot);

    for (let i = 0; i < 4; i++) {
      const slatL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.08, 0.05), i % 2 === 0 ? blackenedSteelMat : walnutWoodMat);
      slatL.position.set(0.28 + i * 0.52, 1.08, 0);
      leftDoorPivot.add(slatL);

      const slatR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.08, 0.05), i % 2 === 0 ? blackenedSteelMat : walnutWoodMat);
      slatR.position.set(-0.28 - i * 0.52, 1.08, 0);
      rightDoorPivot.add(slatR);
    }

    // 6. Signature B.Y.H Pitched Roof & 4-Pane Luminous Gable Window
    const roofAssembly = new THREE.Group();
    roofAssembly.position.set(0, 2.72, 0);
    pavilion.add(roofAssembly);

    const leftRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.12, 4.1), blackenedSteelMat);
    leftRoofSlab.position.set(-1.32, 0.62, 0);
    leftRoofSlab.rotation.z = 0.44;
    leftRoofSlab.castShadow = true;
    roofAssembly.add(leftRoofSlab);

    const rightRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.12, 4.1), blackenedSteelMat);
    rightRoofSlab.position.set(1.32, 0.62, 0);
    rightRoofSlab.rotation.z = -0.44;
    rightRoofSlab.castShadow = true;
    roofAssembly.add(rightRoofSlab);

    // Gold Chevron Ridge Fascia (echoing the B.Y.H logo roof stroke)
    const leftGoldBeam = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.13, 0.12), brushedGoldMat);
    leftGoldBeam.position.set(-1.39, 0.63, 2.02);
    leftGoldBeam.rotation.z = 0.44;
    roofAssembly.add(leftGoldBeam);

    const rightGoldBeam = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.13, 0.12), brushedGoldMat);
    rightGoldBeam.position.set(1.39, 0.63, 2.02);
    rightGoldBeam.rotation.z = -0.44;
    roofAssembly.add(rightGoldBeam);

    const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 4.14), brushedGoldMat);
    ridgeCap.position.set(0, 1.32, 0);
    roofAssembly.add(ridgeCap);

    // 4-Pane Gable Window (exact architectural nod to the B.Y.H World mark)
    const windowFrame = new THREE.Group();
    windowFrame.position.set(0, 0.56, 1.98);
    const paneOffsets: [number, number][] = [
      [-0.14, 0.14],
      [0.14, 0.14],
      [-0.14, -0.14],
      [0.14, -0.14],
    ];
    paneOffsets.forEach(([px, py]) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.06), windowGlowMat);
      pane.position.set(px, py, 0);
      windowFrame.add(pane);
    });
    roofAssembly.add(windowFrame);

    // Animation & Interaction State
    let frameId = 0;
    let isDisposed = false;
    let openingActive = false;
    let openProgress = 0;
    let lastTime = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let renderBusy = false;
    let renderDirty = false;
    let completed = false;

    const targetCamPos = new THREE.Vector3(0, baseCamY, baseCamZ);
    const targetLookAt = new THREE.Vector3(0, 0.72, 0);
    const currentLookAt = new THREE.Vector3(0, 0.72, 0);

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateScene(dt: number) {
      if (openingActive) {
        openProgress = Math.min(1, openProgress + dt * 0.48);
        const roofTargetY = 2.72 + openProgress * 1.45;
        roofAssembly.position.y = THREE.MathUtils.damp(roofAssembly.position.y, roofTargetY, 4.5, dt);
        leftDoorPivot.rotation.y = THREE.MathUtils.damp(leftDoorPivot.rotation.y, -Math.PI * 0.56, 4.8, dt);
        rightDoorPivot.rotation.y = THREE.MathUtils.damp(rightDoorPivot.rotation.y, Math.PI * 0.56, 4.8, dt);
        hearthLight.intensity = THREE.MathUtils.damp(hearthLight.intensity, 4.4, 4, dt);

        targetCamPos.set(0, 1.95, baseCamZ - openProgress * (baseCamZ - 3.8));
        targetLookAt.set(0, 1.25, -0.5);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 4.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 4.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 4.2, dt);
        currentLookAt.lerp(targetLookAt, 1 - Math.exp(-4.5 * dt));
        camera.lookAt(currentLookAt);

        if (openProgress >= 0.98 && !completed) {
          completed = true;
          onCompleteRef.current();
        }
      } else {
        // Gentle architectural turntable + pointer parallax
        pavilion.rotation.y = THREE.MathUtils.damp(
          pavilion.rotation.y,
          pointerX * 0.24,
          3.2,
          dt,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          baseCamY + pointerY * 0.35,
          3.2,
          dt,
        );
        camera.lookAt(0, 0.72, 0);
      }
    }

    function requestRender() {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (isDisposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        updateScene(dt);
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty || openingActive) {
            if (openingActive && !completed) {
              requestRender();
            } else if (renderDirty) {
              requestRender();
            }
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    function continuousTick() {
      if (isDisposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      updateScene(dt);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        if (openingActive && !completed) {
          afterDraw(continuousTick);
        }
      } else {
        frameId = requestAnimationFrame(continuousTick);
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
      frameId = requestAnimationFrame(continuousTick);
    } else {
      // Initial crisp render on software WebGL
      renderer.render(scene, camera);
    }

    triggerOpenRef.current = () => {
      if (openingActive) return;
      openingActive = true;
      setIsOpening(true);
      if (soundEnabledRef.current) {
        playArchitecturalChord();
      }
      if (isSoftwareGl) {
        lastTime = performance.now();
        continuousTick();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (openingActive) return;
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * -2;
      if (isSoftwareGl) {
        requestRender();
      }
    };

    const handleResize = () => {
      if (!container || isDisposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const portrait = w / Math.max(h, 1) < 0.85;
      camera.fov = portrait ? 48 : 42;
      camera.aspect = w / h;
      if (!openingActive) {
        camera.position.z = portrait ? 21.8 : 11.4;
        camera.position.y = portrait ? 3.8 : 3.05;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (isSoftwareGl) {
        renderer.render(scene, camera);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'BUTTON' && activeTag !== 'A') {
          e.preventDefault();
          triggerOpenRef.current?.();
        }
      }
    };

    container.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      woodTexture.dispose();
      stoneTexture.dispose();
      shadowDiscTex.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleEnterSpace = () => {
    if (webglUnavailable) {
      onComplete();
      return;
    }
    triggerOpenRef.current?.();
  };

  return (
    <div
      data-testid="intro-stage"
      className="relative min-h-dvh w-full overflow-hidden bg-[#101012] text-[#FAF8F4] flex flex-col justify-between"
    >
      {/* Dedicated WebGL Mount Container */}
      {!webglUnavailable ? (
        <div
          ref={mountRef}
          data-testid="intro-3d-canvas"
          onClick={handleEnterSpace}
          className="absolute inset-0 w-full h-full cursor-pointer"
        />
      ) : (
        /* Graceful architectural 2D fallback when WebGL is disabled or reduced-motion is on */
        <div className="absolute inset-0 flex items-center justify-center bg-[#101012] architectural-grid px-6">
          <svg
            viewBox="0 0 600 400"
            className="w-full max-w-2xl opacity-50"
            aria-hidden="true"
          >
            <path d="M120 200 L300 75 L480 200" fill="none" stroke="#C8942B" strokeWidth="4" />
            <rect x="275" y="135" width="20" height="20" fill="#C8942B" />
            <rect x="305" y="135" width="20" height="20" fill="#C8942B" />
            <rect x="275" y="165" width="20" height="20" fill="#C8942B" />
            <rect x="305" y="165" width="20" height="20" fill="#C8942B" />
            <line x1="150" y1="200" x2="150" y2="330" stroke="#FAF8F4" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="450" y1="200" x2="450" y2="330" stroke="#FAF8F4" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="110" y1="330" x2="490" y2="330" stroke="#C8942B" strokeWidth="2" />
          </svg>
        </div>
      )}

      {/* Top Overlay Header */}
      <header className="relative z-10 flex items-center justify-between gap-2 px-4 sm:px-10 pt-[max(1rem,env(safe-area-inset-top))] pb-4 sm:py-6 pointer-events-none">
        <div className="flex items-center gap-2.5 sm:gap-5 pointer-events-auto min-w-0">
          <ByhLogo variant="dark-surface" size="sm" />
          <span aria-hidden="true" className="h-5 sm:h-6 w-px bg-white/20 shrink-0" />
          <RexMediaLogo variant="dark-surface" size="sm" />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'Mute architectural audio' : 'Enable architectural audio'}
            className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#18181B]/95 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#FAF8F4] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#DFB55B]" /> : <VolumeX className="h-3.5 w-3.5 text-white/60" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            className="inline-flex min-h-[38px] items-center rounded-md border border-white/20 bg-[#18181B]/95 px-3 sm:px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:border-[#C8942B] hover:text-[#DFB55B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </header>

      {/* Bottom Interactive Prompt Dock */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-6 pointer-events-none">
        <div className="rounded-lg border border-white/15 bg-[#141416]/95 px-4 py-4 sm:px-7 sm:py-5 pointer-events-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] tracking-wide text-[#DFB55B]">
              Commercial Growth Proposal · Karachi, Pakistan
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF8F4] text-balance leading-snug">
              Build Your Home World: Four Material Divisions, One Digital Standard
            </h1>
            <p className="text-xs text-[#C9C3B8]">
              Wood · Metal · Fibreglass · Glass · Tap the pavilion to step inside.
            </p>
          </div>

          <button
            type="button"
            onClick={handleEnterSpace}
            disabled={isOpening}
            className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C8942B] px-5 py-2.5 text-sm font-semibold text-[#141414] hover:bg-[#DFB55B] disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isOpening ? 'Opening Pavilion...' : 'Enter the Dream Space'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
