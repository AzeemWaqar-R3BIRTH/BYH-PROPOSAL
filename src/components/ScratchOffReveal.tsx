import { RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  calculateScratchedRatio,
  shouldUnlockScratchCard,
} from '../utils/proposalLogic';

interface ScratchOffRevealProps {
  formattedAmount: string;
  currency: string;
  onConfirmRetainer: () => void;
}

export function ScratchOffReveal({
  formattedAmount,
  currency,
  onConfirmRetainer,
}: ScratchOffRevealProps) {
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
    const width = Math.max(280, Math.floor(rect.width || 440));
    const height = Math.max(220, Math.floor(rect.height || 260));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#8D6114');
    grad.addColorStop(0.28, '#D7A844');
    grad.addColorStop(0.5, '#F0CE78');
    grad.addColorStop(0.75, '#C59028');
    grad.addColorStop(1, '#875C12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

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

    ctx.strokeStyle = 'rgba(20, 18, 14, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    ctx.fillStyle = '#15120D';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const maxTextWidth = width - 48;
    const headlineSize = Math.max(15, Math.min(22, Math.round(width / 19)));
    const eyebrowSize = Math.max(9.5, Math.min(11, Math.round(width / 36)));
    const hintSize = Math.max(10, Math.min(12, Math.round(width / 33)));

    ctx.font = `600 ${eyebrowSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('B.Y.H WORLD  ·  REX MEDIA', width / 2, height / 2 - 26, maxTextWidth);

    ctx.font = `700 ${headlineSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('Scratch to Reveal Monthly Retainer', width / 2, height / 2 + 2, maxTextWidth);

    ctx.font = `500 ${hintSize}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = 'rgba(21, 18, 13, 0.78)';
    ctx.fillText('Drag across this seal with mouse or touch', width / 2, height / 2 + 28, maxTextWidth);
  }, []);

  useEffect(() => {
    paintGoldFoil();
    const canvas = canvasRef.current;
    const handleResize = () => {
      if (!revealed) {
        paintGoldFoil();
      }
    };
    window.addEventListener('resize', handleResize);
    let observer: ResizeObserver | null = null;
    if (canvas && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(handleResize);
      observer.observe(canvas);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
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
      className="flex flex-col justify-between space-y-5 rounded-lg border border-[#C8942B]/35 bg-[#0D0D10] p-5 sm:p-8 text-[#F3EFE6] print-accent-panel print-avoid-break"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-white/10 pb-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#DFB55B]">
            Monthly Investment ({currency})
          </p>
          <h4 className="mt-1 font-display text-2xl font-semibold text-[#F3EFE6] leading-tight">
            Total Monthly Retainer
          </h4>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto no-print shrink-0">
          {!revealed ? (
            <>
              <span className="font-mono-nums text-xs text-[#B5AFA4]">
                {scratchPercent}%
              </span>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="rounded-md border border-white/20 bg-[#17171C] px-3 py-1.5 text-xs font-medium text-[#F3EFE6] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reveal
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset scratch card foil"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#17171C] px-3 py-1.5 text-xs font-medium text-[#B5AFA4] hover:border-[#C8942B] hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span>Reset Foil</span>
            </button>
          )}
        </div>
      </div>

      {/* Scratch Surface + Revealed Monthly Retainer */}
      <div className="relative overflow-hidden rounded-lg border border-[#C8942B]/35 bg-[#16161B] min-h-[200px] sm:min-h-[210px] print:min-h-0 flex items-center justify-center">
        <div className="w-full px-5 sm:px-6 py-7 sm:py-8 print:py-5 text-center space-y-2.5 sm:space-y-3 select-none">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-widest text-[#DFB55B]">
            All 8 Core Services Included
          </p>
          <p className="font-mono-nums text-3xl sm:text-5xl print:text-4xl font-semibold tracking-tight text-[#F3EFE6]">
            {formattedAmount}
          </p>
          <p className="text-sm text-[#B5AFA4]">per month</p>
          <p className="pt-1.5 text-xs text-[#B5AFA4]">
            Paid media advertising spend is separate and billed directly to ad platforms.
          </p>
        </div>

        <canvas
          ref={canvasRef}
          data-testid="scratch-canvas"
          aria-label="Scratch gold foil card to reveal total monthly retainer"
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

      <div className="space-y-3 no-print">
        <button
          type="button"
          onClick={onConfirmRetainer}
          className="w-full rounded-md bg-[#C8942B] px-5 py-3 text-sm font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors cursor-pointer"
        >
          Confirm Scope & Book Strategy Call
        </button>
        <p className="text-[11px] leading-relaxed text-[#B5AFA4]">
          Commercial terms: 6 month initial growth horizon · Advertising budget billed separately.
        </p>
      </div>
    </div>
  );
}
