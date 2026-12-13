"use client";

import { ChevronLeft, ChevronRight, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type GalleryFigure = {
  src: string;
  video?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

type Labels = {
  close: string;
  previous: string;
  next: string;
  zoomIn: string;
  zoomOut: string;
  /** "{current} of {total}" */
  counter: string;
};

/** How far the picture zooms, as a multiple of the size that fits the screen. */
const MAX_ZOOM = 4;

const isPortrait = (figure: GalleryFigure) => figure.height > figure.width;

/*
  Small screenshots (phone mockups) are already light WebP files the optimizer cannot improve.
  Serving the file itself gives the thumbnail and the lightbox the same URL, so the lightbox
  opens from the browser cache instead of waiting for a new optimized size.
*/
const isSmall = (figure: GalleryFigure) => figure.width <= 640;

/** The width the lightbox shows the picture at: the screen width, or less for tall pictures. */
const fitSizes = (figure: GalleryFigure) =>
  `min(100vw, calc((100dvh - 12rem) * ${(figure.width / figure.height).toFixed(3)}))`;

const iconButton =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink shadow-md transition-colors hover:border-accent hover:text-accent";

/**
 * Figures link to the full image or video, so the gallery works without JavaScript. With
 * it, a modal <dialog> opens instead: arrows and swipe between figures, Esc to close. Click or tap
 * zooms in at that point and again to zoom out; the wheel or a pinch zooms smoothly around the
 * pointer, and a drag pans.
 * Videos play with native controls and are not zoomable.
 */
export function Gallery({ figures, labels }: { figures: GalleryFigure[]; labels: Labels }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const pan = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const dragged = useRef(false);
  /** The image point (as fractions) to keep under the screen point (clientX, clientY) while zooming. */
  const anchor = useRef({ x: 0.5, y: 0.5, clientX: 0, clientY: 0 });
  /** Width of the image when it fits the screen, measured when zooming in. */
  const fitWidth = useRef(0);
  const [index, setIndex] = useState(0);
  /** Width of the zoomed image in pixels, or null when it fits the screen. */
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  const [panning, setPanning] = useState(false);
  const zoomed = zoomWidth !== null;
  const figure = figures[index];

  const show = (next: number) => {
    setIndex((next + figures.length) % figures.length);
    setZoomWidth(null);
  };
  const close = () => dialogRef.current?.close();

  /** The picture's box on screen. Unzoomed, object-contain letterboxes it inside the <img>. */
  const pictureBox = (image: HTMLImageElement) => {
    const box = image.getBoundingClientRect();
    if (zoomed) return box;
    const padding = Number.parseFloat(getComputedStyle(image).paddingLeft);
    const available = box.width - 2 * padding;
    const ratio = figure.width / figure.height;
    const width = Math.min(available, box.height * ratio);
    const height = width / ratio;
    return {
      left: box.left + padding + (available - width) / 2,
      top: box.top + (box.height - height) / 2,
      width,
      height,
    };
  };

  /**
   * Zooms the picture to `scale` times its current size, keeping the point at (clientX, clientY),
   * or the middle of the screen, in place. Back at the fitted size or below, it fits again.
   */
  const zoomBy = (scale: number, clientX?: number, clientY?: number) => {
    const viewport = viewportRef.current;
    const image = viewport?.querySelector("img");
    if (!viewport || !image) return;
    const box = pictureBox(image);
    if (!zoomed) fitWidth.current = box.width;
    const screen = viewport.getBoundingClientRect();
    const x = clientX ?? screen.left + screen.width / 2;
    const y = clientY ?? screen.top + screen.height / 2;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    anchor.current = {
      x: clamp((x - box.left) / box.width),
      y: clamp((y - box.top) / box.height),
      clientX: x,
      clientY: y,
    };
    const width = Math.min(box.width * scale, fitWidth.current * MAX_ZOOM);
    setZoomWidth(width <= fitWidth.current * 1.01 ? null : Math.round(width));
  };

  // Scrolls so the anchored picture point stays under the pointer at the new size.
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const image = viewport?.querySelector("img");
    if (zoomWidth === null || !viewport || !image) return;
    const box = image.getBoundingClientRect();
    const { x, y, clientX, clientY } = anchor.current;
    viewport.scrollBy(box.left - (clientX - x * box.width), box.top - (clientY - y * box.height));
  }, [zoomWidth]);

  // The wheel (or a trackpad pinch) zooms around the pointer. React's onWheel is passive and could
  // not stop the browser's own ctrl+wheel page zoom. Attached anew on each render to see the zoom.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || figure.video) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      // Firefox can report lines instead of pixels; a pinch reports small pixel steps.
      const delta = event.deltaY * (event.deltaMode === 1 ? 40 : 1) * (event.ctrlKey ? 4 : 1);
      zoomBy(Math.exp(-delta * 0.002), event.clientX, event.clientY);
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  });

  return (
    <>
      {/* Phone screenshots take half the width of wide ones, so they do not tower over them. */}
      <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {figures.map((item, itemIndex) => (
          <figure key={item.src} className={isPortrait(item) ? "col-span-1" : "col-span-2"}>
            <a
              href={item.video ?? item.src}
              aria-haspopup="dialog"
              onClick={(event) => {
                event.preventDefault();
                show(itemIndex);
                dialogRef.current?.showModal();
              }}
              className={`relative block overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent ${item.video ? "cursor-pointer" : "cursor-zoom-in"}`}
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                unoptimized={isSmall(item)}
                sizes={
                  isPortrait(item)
                    ? "(min-width: 1152px) 252px, (min-width: 1024px) 25vw, 50vw"
                    : "(min-width: 1152px) 528px, (min-width: 1024px) 50vw, 100vw"
                }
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

      <dialog
        ref={dialogRef}
        aria-label={figure.caption}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ink backdrop:bg-paper"
        onClose={() => viewportRef.current?.querySelector("video")?.pause()}
        onKeyDown={(event) => {
          // Esc first zooms out, and closes the dialog only from there.
          if (event.key === "Escape" && zoomed) {
            event.preventDefault();
            setZoomWidth(null);
          }
          // Arrows seek a focused video and scroll a zoomed image, so they only switch figures otherwise.
          if (zoomed || event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowLeft") show(index - 1);
          if (event.key === "ArrowRight") show(index + 1);
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 p-3 sm:p-5">
            <p className="text-sm text-muted" aria-live="polite">
              {labels.counter
                .replace("{current}", String(index + 1))
                .replace("{total}", String(figures.length))}
            </p>
            <div className="flex gap-2">
              {figure.video ? null : (
                <button
                  type="button"
                  onClick={() => (zoomed ? setZoomWidth(null) : zoomBy(2))}
                  className={iconButton}
                  aria-label={zoomed ? labels.zoomOut : labels.zoomIn}
                  title={zoomed ? labels.zoomOut : labels.zoomIn}
                >
                  {zoomed ? <ZoomOut aria-hidden size={20} /> : <ZoomIn aria-hidden size={20} />}
                </button>
              )}
              <button
                type="button"
                onClick={close}
                className={iconButton}
                aria-label={labels.close}
                title={labels.close}
              >
                <X aria-hidden size={20} />
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1">
            {/* biome-ignore lint/a11y/noStaticElementInteractions: pointer shortcut; the zoom button and Esc work from the keyboard */}
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: pointer shortcut; the zoom button and Esc work from the keyboard */}
            <div
              ref={viewportRef}
              className={`absolute inset-0 ${zoomed ? `flex overflow-auto overscroll-contain ${panning ? "cursor-grabbing" : "cursor-zoom-out"}` : "touch-pan-y"}`}
              // A click (not a drag) zooms in on the picture, or anywhere zooms back out.
              onClick={(event) => {
                if (dragged.current || figure.video) return;
                if (zoomed) setZoomWidth(null);
                else if (event.target instanceof HTMLImageElement)
                  zoomBy(2, event.clientX, event.clientY);
              }}
              onPointerDown={(event) => {
                dragged.current = false;
                // Dragging along the video's timeline must not swipe to the next figure.
                if (figure.video) return;
                if (!zoomed) {
                  swipeStart.current = event.clientX;
                } else if (event.pointerType === "mouse") {
                  // Touch screens pan the zoomed image natively; a mouse drags it.
                  const viewport = event.currentTarget;
                  pan.current = {
                    x: event.clientX,
                    y: event.clientY,
                    left: viewport.scrollLeft,
                    top: viewport.scrollTop,
                  };
                  viewport.setPointerCapture(event.pointerId);
                }
              }}
              onPointerMove={(event) => {
                if (!pan.current) return;
                const dx = event.clientX - pan.current.x;
                const dy = event.clientY - pan.current.y;
                if (!dragged.current && Math.abs(dx) + Math.abs(dy) > 4) {
                  dragged.current = true;
                  setPanning(true);
                }
                event.currentTarget.scrollLeft = pan.current.left - dx;
                event.currentTarget.scrollTop = pan.current.top - dy;
              }}
              onPointerUp={(event) => {
                pan.current = null;
                setPanning(false);
                if (swipeStart.current === null) return;
                const distance = event.clientX - swipeStart.current;
                swipeStart.current = null;
                if (Math.abs(distance) > 50) {
                  dragged.current = true;
                  show(distance < 0 ? index + 1 : index - 1);
                }
              }}
            >
              {figure.video ? (
                <video
                  key={figure.video}
                  src={figure.video}
                  poster={figure.src}
                  width={figure.width}
                  height={figure.height}
                  aria-label={figure.alt}
                  controls
                  // Gallery videos are silent screen recordings, so there is nothing to caption.
                  muted
                  playsInline
                  preload="none"
                  className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-[calc(100%-8rem)] sm:max-w-[calc(100%-10rem)]"
                />
              ) : (
                <Image
                  key={figure.src}
                  src={figure.src}
                  width={figure.width}
                  height={figure.height}
                  alt={figure.alt}
                  unoptimized={isSmall(figure)}
                  sizes={zoomed ? `${zoomWidth}px` : fitSizes(figure)}
                  draggable={false}
                  style={zoomed ? { width: zoomWidth } : undefined}
                  className={
                    zoomed
                      ? "m-auto h-auto max-w-none shrink-0 select-none"
                      : "size-full cursor-zoom-in object-contain px-16 select-none sm:px-20"
                  }
                />
              )}
            </div>
            <button
              type="button"
              onClick={() => show(index - 1)}
              className={`${iconButton} absolute top-1/2 left-3 -translate-y-1/2 sm:left-5`}
              aria-label={labels.previous}
              title={labels.previous}
            >
              <ChevronLeft aria-hidden size={22} />
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              className={`${iconButton} absolute top-1/2 right-3 -translate-y-1/2 sm:right-5`}
              aria-label={labels.next}
              title={labels.next}
            >
              <ChevronRight aria-hidden size={22} />
            </button>
          </div>

          <p className="mx-auto max-w-3xl p-4 text-center text-muted sm:p-6">{figure.caption}</p>
        </div>
      </dialog>
    </>
  );
}
