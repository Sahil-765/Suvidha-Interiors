"use client";

import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";
import { useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel?: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  beforeLabel = "Concept view",
  afterSrc,
  afterAlt,
  afterLabel = "Completed work",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(50);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(pct));
  }

  return (
    <div className="select-none">
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        onPointerDown={(e) => updateFromClientX(e.clientX)}
        className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden border border-hairline bg-linen touch-none"
      >
        {/* After (base layer) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <span className="absolute right-3 top-3 z-10 border border-white/25 bg-walnut/90 px-2.5 py-1 text-xs font-medium text-white">
          {afterLabel}
        </span>

        {/* Before (clipped layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 z-10 border border-white/25 bg-ink/85 px-2.5 py-1 text-xs font-medium text-white">
            {beforeLabel}
          </span>
        </div>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-brass"
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brass bg-white text-ink shadow-sm">
            <ArrowLeftRight className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Keyboard-accessible range control */}
      <div className="mt-3 flex items-center gap-3">
        <label htmlFor="before-after-range" className="text-xs uppercase tracking-wider text-deep-brass">
          Compare spaces
        </label>
        <input
          id="before-after-range"
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Comparison slider percentage"
          className="h-2 flex-1 accent-brass"
        />
      </div>
    </div>
  );
}
