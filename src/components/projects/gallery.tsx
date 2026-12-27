"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import {
  type GalleryFigure,
  gridSizes,
  isPortrait,
  isSmall,
  type Labels,
  Lightbox,
  type LightboxHandle,
} from "./lightbox";

/**
 * Figures link to the full image or video, so the gallery works without JavaScript. With it, they
 * open in the lightbox instead.
 */
export function Gallery({ figures, labels }: { figures: GalleryFigure[]; labels: Labels }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<LightboxHandle>(null);

  return (
    <>
      {/* Phone screenshots take half the width of wide ones, so they do not tower over them. */}
      <div ref={gridRef} className="mt-6 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {figures.map((item, index) => (
          <figure key={item.src} className={isPortrait(item) ? "col-span-1" : "col-span-2"}>
            <a
              href={item.video ?? item.src}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.preventDefault();
                lightboxRef.current?.open(index);
              }}
              className={`relative block overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent ${item.video ? "cursor-pointer" : "cursor-zoom-in"}`}
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                unoptimized={isSmall(item)}
                sizes={gridSizes(item)}
                className="h-auto w-full"
              />
              {item.video ? (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-accent text-on-accent shadow-lg"
                >
                  <Play size={28} className="translate-x-0.5" fill="currentColor" />
                </span>
              ) : null}
            </a>
            <figcaption className="mt-3 text-muted">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Lightbox
        ref={lightboxRef}
        figures={figures}
        labels={labels}
        // The page goes on where the lightbox ended, not where it was opened.
        onClose={(index) => gridRef.current?.querySelectorAll("a")[index]?.focus()}
      />
    </>
  );
}
