"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

export function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  label,
  illustrative = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  className = "",
}: {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  label: string;
  illustrative?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure className={`group relative isolate overflow-hidden rounded-xl bg-ink-900 select-none ${className}`}>
      <div className="relative aspect-[7/5] w-full">
        {/* After (full) */}
        <Image src={after} alt={afterAlt} fill sizes={sizes} placeholder="blur" className="object-cover" />
        {/* Before (clipped from the right) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={beforeAlt} fill sizes={sizes} placeholder="blur" className="object-cover" />
        </div>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.15)]"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-brand-600 text-white shadow-lg transition group-has-[input:focus-visible]:ring-4 group-has-[input:focus-visible]:ring-brand-300">
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded bg-ink-950/80 px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.14em] text-white uppercase">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 rounded bg-brand-600 px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.14em] text-white uppercase">
          After
        </span>

        <label htmlFor={id} className="sr-only">
          {label}: drag to compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-valuetext={`${pos}% before shown`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none opacity-0"
        />
      </div>
      {illustrative && (
        <figcaption className="pointer-events-none absolute bottom-3 left-3 z-10 rounded bg-white/90 px-2 py-1 text-[11px] font-medium text-ink-700">
          Illustrative example
        </figcaption>
      )}
    </figure>
  );
}
