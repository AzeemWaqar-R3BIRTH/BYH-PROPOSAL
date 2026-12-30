import { Sparkles, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  calculateScratchedRatio,
  shouldUnlockScratchCard,
} from '../utils/proposalLogic';

interface ScratchOffRevealProps {
  onClaimAllocation: () => void;
}

export function ScratchOffReveal({ onClaimAllocation }: ScratchOffRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastMeasureRef = useRef<number>(0);

  const [revealed, setRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width || 640));
    const height = Math.max(220, Math.floor(rect.height || 260));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Brushed metallic gold foil gradient matching B.Y.H World gold finish
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#8D6114');
    grad.addColorStop(0.28, '#D7A844');
    grad.addColorStop(0.5, '#F0CE78');
    grad.addColorStop(0.75, '#C59028');
    grad.addColorStop(1, '#875C12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed metal directional grain lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.14)';
    ctx.lineWidth = 1;
    for (let y = -height; y < width + height; y += 7) {
      ctx.beginPath();
      ctx.moveTo(y, 0);
      ctx.lineTo(y - height * 0.45, height);
      ctx.stroke();
    }
    ctx.restore();

    // Inner architectural hairline frame
    ctx.strokeStyle = 'rgba(20, 18, 14, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    // Engraved dark ink seal copy on the foil surface
    ctx.fillStyle = '#15120D';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('B.Y.H WORLD  ·  REX MEDIA', width / 2, height / 2 - 24);

    ctx.font = '700 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Scratch Gold Foil to Reveal Launch Privilege', width / 2, height / 2 + 4);

    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(21, 18, 13, 0.78)';
    ctx.fillText('Drag across this metallic seal with mouse or touch', width / 2, height / 2 + 32);
  }, []);

  useEffect(() => {
    paintGoldFoil();
    const handleResize = () => {
      if (!revealed) {
        paintGoldFoil();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintGoldFoil, revealed]);

  const measureProgress = useCallback((force = false) => {
    const now = performance.now();
    if (!force && now - lastMeasureRef.current < 90) return;
    lastMeasureRef.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    const sampleAlphas: number[] = [];
    const stride = 16;
    for (let i = 3; i < imageData.length; i += 4 * stride) {
      sampleAlphas.push(imageData[i]);
    }

    const ratio = calculateScratchedRatio(sampleAlphas);
    setScratchPercent(Math.min(100, Math.round(ratio * 100)));
    if (shouldUnlockScratchCard(ratio)) {
      setRevealed(true);
    }
  }, []);

  const scratchAtPoint = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000000';
    ctx.fillStyle = '#000000';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 52;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    measureProgress(false);
  };

  const handleReset = () => {
    setRevealed(false);
    setScratchPercent(0);
    lastPointRef.current = null;
    window.requestAnimationFrame(() => {
      paintGoldFoil();
    });
  };

  return (
    <div
      data-testid="scratch-reveal-card"
      data-revealed={revealed ? 'true' : 'false'}
      className="rounded-lg border border-[#C8942B]/40 bg-[#18181D] p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Private Client Allocation
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
            Founding Partnership Privilege
          </h3>
        </div>

        <div className="flex items-center gap-3 no-print">
          {!revealed ? (
            <>
              <span className="font-mono-nums text-xs text-[#B5AFA4]">
                {scratchPercent}% cleared
              </span>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="rounded-md border border-white/20 bg-[#121216] px-3.5 py-2 text-xs font-medium text-[#F3EFE6] hover:border-[#C8942B] transition-colors cursor-pointer"
              >
                Reveal Privilege
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#121216] px-3.5 py-2 text-xs font-medium text-[#B5AFA4] hover:border-[#C8942B] hover:text-[#F3EFE6] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Foil</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Scratch Surface + Revealed Reward Layer */}
      <div className="relative overflow-hidden rounded-lg border border-[#C8942B]/35 bg-[#0D0D10] min-h-[240px] sm:min-h-[250px] flex items-center">
        {/* Revealed Content Layer */}
        <div className="w-full p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFB55B]">
              <Sparkles className="h-4 w-4" />
              <span>Complimentary Launch Allocation Unlocked</span>
            </div>
            <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
              Complimentary First Karachi Workshop & Space Production Shoot
            </h4>
            <p className="text-sm leading-relaxed text-[#B5AFA4]">
              Included at zero additional production fee when B.Y.H World confirms the 6 Month Growth Partnership within 14 days of proposal review. Covers a dedicated cinema and photography crew capturing Wood, Metal, Fibreglass, and Glass fabrication alongside finished interior walkthroughs.
            </p>
            <p className="font-mono-nums text-xs text-[#DFB55B]">
              Allocation Reference: BYHLAUNCH · Valid for 14 Days
            </p>
          </div>

          <div className="shrink-0 no-print">
            <button
              type="button"
              onClick={onClaimAllocation}
              className="inline-flex items-center justify-center rounded-md bg-[#C8942B] px-5 py-3 text-sm font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors whitespace-nowrap cursor-pointer"
            >
              Claim Launch Shoot Allocation
            </button>
          </div>
        </div>

        {/* Interactive Gold Foil Scratch Overlay */}
        <canvas
          ref={canvasRef}
          data-testid="scratch-canvas"
          aria-label="Scratch gold foil card to reveal complimentary launch production shoot"
          onPointerDown={(e) => {
            if (revealed) return;
            isDrawingRef.current = true;
            lastPointRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current || revealed) return;
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
            measureProgress(true);
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
            measureProgress(true);
          }}
          style={{ touchAction: 'none' }}
          className={`absolute inset-0 h-full w-full select-none transition-opacity duration-500 print:hidden ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-crosshair'
          }`}
        />
      </div>
    </div>
  );
}
