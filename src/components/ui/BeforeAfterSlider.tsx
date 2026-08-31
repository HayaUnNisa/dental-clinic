import { useCallback, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  src: string;
  alt: string;
  className?: string;
};

/**
 * A single-image, draggable before/after comparison.
 * The "before" side is desaturated/dimmed to represent a pre-treatment
 * baseline; swap in two distinct, consented patient photographs for
 * production use.
 */
export function BeforeAfterSlider({ src, alt, className }: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className={`group relative w-full touch-none overflow-hidden select-none ${className ?? ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* AFTER — base layer */}
      <img src={src} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />

      {/* BEFORE — clipped, desaturated overlay */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={src}
          alt=""
          draggable={false}
          className="h-full w-full object-cover"
          style={{ filter: "grayscale(0.85) brightness(0.82) saturate(0.7) contrast(0.95)" }}
        />
      </div>

      {/* Labels */}
      <span className="absolute left-4 top-4 rounded-[4px] bg-[var(--color-ink)]/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--color-ivory)]">
        Before
      </span>
      <span className="absolute right-4 top-4 rounded-[4px] bg-[var(--color-teal)]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--color-ivory)]">
        After
      </span>

      {/* Divider handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="h-full w-px bg-[var(--color-ivory)]/80" />
        <div className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-[var(--color-ivory)] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105">
            <div className="flex gap-0.5">
              <div className="h-3 w-[3px] rounded-full bg-[var(--color-ink)]" />
              <div className="h-3 w-[3px] rounded-full bg-[var(--color-ink)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
