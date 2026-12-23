"use client";

import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";

type Side = { src: string; alt: string; label: string };

/**
 * Two 16:10 screenshots on top of each other with a draggable split. An invisible native range
 * input covers them, so mouse, touch and keyboard all work. Without scripts and in print the
 * screenshots are stacked instead.
 */
export function CompareSlider({
  before,
  after,
  label,
}: {
  before: Side;
  after: Side;
  label: string;
}) {
  return (
    <div
      className="relative mt-6 grid gap-x-4 gap-y-2 noscript:gap-y-6 print:gap-y-6"
      style={{ "--split": "50%" } as CSSProperties}
    >
      {[before, after].map((side) => (
        <figure key={side.src} className="contents noscript:block print:block">
          <div
            className={`relative col-start-1 row-start-1 aspect-16/10 overflow-hidden rounded-lg border border-line bg-surface noscript:row-auto print:row-auto ${
              side === before
                ? "z-1 [clip-path:inset(0_calc(100%-var(--split))_0_0)] noscript:[clip-path:none] print:[clip-path:none]"
                : ""
            }`}
          >
            <Image
              src={side.src}
              alt={side.alt}
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption
            className={`col-start-1 row-start-2 text-sm text-muted noscript:mt-2 print:mt-2 ${
              side === before ? "justify-self-start" : "justify-self-end"
            }`}
          >
            {side.label}
          </figcaption>
        </figure>
      ))}
      <div className="relative z-2 col-start-1 row-start-1 noscript:hidden print:hidden">
        <input
          type="range"
          aria-label={label}
          defaultValue={50}
          // Firefox restores the value on reload, which would no longer match the split.
          autoComplete="off"
          onInput={(event) =>
            event.currentTarget
              .closest<HTMLElement>("[style]")
              ?.style.setProperty("--split", `${event.currentTarget.value}%`)
          }
          className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-(--split) w-0.5 -translate-x-1/2 bg-accent peer-focus-visible:[&>span]:outline-2"
        >
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-accent text-on-accent shadow-md outline-offset-3 outline-accent">
            <ChevronsLeftRight size={20} />
          </span>
        </div>
      </div>
    </div>
  );
}
