"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import {
  type PointerEvent,
  type Ref,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export type GalleryFigure = {
  src: string;
  video?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Labels = {
  close: string;
  previous: string;
  next: string;
  zoomIn: string;
  zoomOut: string;
  /** Link to the image or video file. */
  original: string;
  /** Names the row of thumbnails. */
  all: string;
  /** "{current} of {total}" */
  counter: string;
};

export type LightboxHandle = { open: (index: number) => void };

/** How far the picture zooms, as a multiple of the size that fits the screen. */
const MAX_ZOOM = 4;
/** A swipe counts from this distance, or from a shorter one when it is fast. */
const SWIPE_DISTANCE = 80;
const FLICK_DISTANCE = 25;
const FLICK_SPEED = 0.4;

export const isPortrait = (figure: GalleryFigure) => figure.height > figure.width;

/*
  Small screenshots (phone mockups) are already light WebP files the optimizer cannot improve.
  Serving the file itself gives the thumbnail and the lightbox the same URL, so the lightbox
  opens from the browser cache instead of waiting for a new optimized size.
*/
export const isSmall = (figure: GalleryFigure) => figure.width <= 640;

/** The width of the picture on the page. */
export const gridSizes = (figure: GalleryFigure) =>
  isPortrait(figure)
    ? "(min-width: 1152px) 252px, (min-width: 1024px) 25vw, 50vw"
    : "(min-width: 1152px) 528px, (min-width: 1024px) 50vw, 100vw";

/** The width the lightbox shows the picture at: the screen width, or less for tall pictures. */
const fitSizes = (figure: GalleryFigure) =>
  `min(100vw, calc((100dvh - 15rem) * ${(figure.width / figure.height).toFixed(3)}))`;

const iconButton =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink shadow-md transition-colors hover:border-accent hover:text-accent";

/** Room for the arrows, which touch screens do without. */
const fitted = "absolute inset-0 size-full object-contain px-3 select-none pointer-fine:px-20";

const still = { x: 0, y: 0 };

/**
 * A modal <dialog> with one figure at a time. Arrow keys, a swipe or the thumbnails move between
 * figures; Esc, a click beside the picture or a swipe down closes it. A click or tap zooms in at
 * that point and again to zoom out; the wheel or a pinch zooms smoothly, and a drag pans.
 * Videos play with native controls and are not zoomable.
 */
export function Lightbox({
  ref,
  figures,
  labels,
  onClose,
}: {
  ref: Ref<LightboxHandle>;
  figures: GalleryFigure[];
  labels: Labels;
  onClose: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  /** The slide on screen, which scrolls when its picture is zoomed. */
  const slideRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number; time: number; axis?: "x" | "y" } | null>(null);
  const pan = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const pinch = useRef(0);
  const dragged = useRef(false);
  /** The image point (as fractions) to keep under the screen point (clientX, clientY) while zooming. */
  const anchor = useRef({ x: 0.5, y: 0.5, clientX: 0, clientY: 0 });
  /** Width of the image when it fits the screen, measured when zooming in. */
  const fitWidth = useRef(0);
  const [opened, setOpened] = useState(false);
  /**
   * Counts on past both ends, so that every slide keeps its element while it moves. An element
   * that stays has its picture loaded, and nothing blinks.
   */
  const [position, setPosition] = useState(0);
  /** Width of the zoomed image in pixels, or null when it fits the screen. */
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  /** How far a finger has pulled the picture, or null when none does. */
  const [pull, setPull] = useState<{ x: number; y: number } | null>(null);
  const [panning, setPanning] = useState(false);

  const total = figures.length;
  const indexOf = (at: number) => ((at % total) + total) % total;
  const index = indexOf(position);
  const figure = figures[index];
  const zoomed = zoomWidth !== null;
  const { x: pullX, y: pullY } = pull ?? still;
  const nameOf = (at: number) =>
    labels.counter.replace("{current}", String(at + 1)).replace("{total}", String(total));

  const show = (next: number) => {
    if (next === position) return;
    slideRef.current?.querySelector("video")?.pause();
    setPosition(next);
    setZoomWidth(null);
  };
  const close = () => dialogRef.current?.close();

  useImperativeHandle(ref, () => ({
    open(at) {
      setPosition(at);
      setZoomWidth(null);
      setOpened(true);
      dialogRef.current?.showModal();
    },
  }));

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
  const picture = () => slideRef.current?.querySelector<HTMLImageElement>("img[data-picture]");

  /**
   * Zooms the picture to `scale` times its current size, keeping the point at (clientX, clientY),
   * or the middle of the screen, in place. Back at the fitted size or below, it fits again.
   */
  const zoomBy = (scale: number, clientX?: number, clientY?: number) => {
    const image = picture();
    if (!slideRef.current || !image) return;
    const box = pictureBox(image);
    if (!zoomed) fitWidth.current = box.width;
    const screen = slideRef.current.getBoundingClientRect();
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
    const slide = slideRef.current;
    const image = slide?.querySelector("img[data-picture]");
    if (zoomWidth === null || !slide || !image) return;
    const box = image.getBoundingClientRect();
    const { x, y, clientX, clientY } = anchor.current;
    slide.scrollBy(box.left - (clientX - x * box.width), box.top - (clientY - y * box.height));
  }, [zoomWidth]);

  // Keeps the current thumbnail in the middle of the strip.
  useEffect(() => {
    const strip = stripRef.current;
    const thumbnail = strip?.children[index];
    if (!opened || !strip || !(thumbnail instanceof HTMLElement)) return;
    strip.scrollTo({
      left: thumbnail.offsetLeft - (strip.clientWidth - thumbnail.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [index, opened]);

  // The wheel and a pinch zoom around the pointer. React's own listeners are passive and could not
  // stop the browser from zooming the page. Attached anew on each render to see the zoom.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || figure.video) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      // Firefox can report lines instead of pixels; a pinch reports small pixel steps.
      const delta = event.deltaY * (event.deltaMode === 1 ? 40 : 1) * (event.ctrlKey ? 4 : 1);
      zoomBy(Math.exp(-delta * 0.002), event.clientX, event.clientY);
    };
    const onTouch = (event: TouchEvent) => {
      if (event.touches.length !== 2) {
        pinch.current = 0;
        return;
      }
      if (event.cancelable) event.preventDefault();
      const [a, b] = event.touches;
      const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch.current > 0) {
        zoomBy(distance / pinch.current, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
      }
      pinch.current = distance;
      dragged.current = true;
      swipe.current = null;
      setPull(null);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouch, { passive: false });
    stage.addEventListener("touchmove", onTouch, { passive: false });
    stage.addEventListener("touchend", onTouch);
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouch);
      stage.removeEventListener("touchmove", onTouch);
      stage.removeEventListener("touchend", onTouch);
    };
  });

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    dragged.current = false;
    // Dragging along the video's timeline must not swipe to the next figure.
    if (event.target instanceof HTMLVideoElement) return;
    if (!zoomed) {
      swipe.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    } else if (event.pointerType === "mouse" && slideRef.current) {
      // Touch screens pan the zoomed image natively; a mouse drags it.
      const { scrollLeft: left, scrollTop: top } = slideRef.current;
      pan.current = { x: event.clientX, y: event.clientY, left, top };
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    const start = pan.current ?? swipe.current;
    if (!start) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!dragged.current) {
      if (Math.abs(x) + Math.abs(y) < 6) return;
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      if (pan.current) setPanning(true);
      else if (swipe.current) swipe.current.axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
    }
    if (pan.current && slideRef.current) {
      slideRef.current.scrollLeft = pan.current.left - x;
      slideRef.current.scrollTop = pan.current.top - y;
    } else if (swipe.current?.axis === "x") {
      setPull({ x: total > 1 ? x : x / 4, y: 0 });
    } else {
      setPull({ x: 0, y: Math.max(0, y) });
    }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    const start = swipe.current;
    stopDragging();
    if (!start?.axis) return;
    const distance = start.axis === "x" ? event.clientX - start.x : event.clientY - start.y;
    const speed = Math.abs(distance) / Math.max(1, event.timeStamp - start.time);
    const isSwipe =
      Math.abs(distance) > SWIPE_DISTANCE ||
      (Math.abs(distance) > FLICK_DISTANCE && speed > FLICK_SPEED);
    if (!isSwipe) return;
    if (start.axis === "y") {
      if (distance > 0) close();
    } else if (total > 1) {
      show(distance < 0 ? position + 1 : position - 1);
    }
  }

  function stopDragging() {
    pan.current = null;
    swipe.current = null;
    setPanning(false);
    setPull(null);
  }

  /** Zooms in on the picture, back out from anywhere, and closes beside the picture. */
  function onClick(clientX: number, clientY: number, target: EventTarget) {
    if (dragged.current || target instanceof HTMLVideoElement) return;
    if (zoomed) {
      setZoomWidth(null);
      return;
    }
    const image = picture();
    const box = image && pictureBox(image);
    const isInside =
      box &&
      clientX >= box.left &&
      clientX <= box.left + box.width &&
      clientY >= box.top &&
      clientY <= box.top + box.height;
    if (isInside) zoomBy(2, clientX, clientY);
    else close();
  }

  const offsets = total > 1 ? [-1, 0, 1] : [0];
  return (
    <dialog
      ref={dialogRef}
      aria-label={figure.caption}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-paper"
      onClose={() => {
        setOpened(false);
        stopDragging();
        onClose(index);
      }}
      onKeyDown={(event) => {
        // Esc first zooms out, and closes the dialog only from there.
        if (event.key === "Escape" && zoomed) {
          event.preventDefault();
          setZoomWidth(null);
        }
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        // Keys control a focused video.
        if (event.target instanceof HTMLVideoElement) return;
        if (!figure.video) {
          if (event.key === "+" || event.key === "=") zoomBy(1.5);
          if (event.key === "-") zoomBy(1 / 1.5);
        }
        // Arrows scroll a zoomed image, so they only switch figures otherwise.
        if (zoomed) return;
        if (event.key === "ArrowLeft") show(position - 1);
        if (event.key === "ArrowRight") show(position + 1);
        if (event.key === "Home") show(position - index);
        if (event.key === "End") show(position - index + total - 1);
      }}
    >
      {/* Nothing is loaded before the first figure is opened. */}
      {opened ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 p-3 sm:px-5">
            <p className="text-sm text-muted tabular-nums" aria-live="polite">
              {nameOf(index)}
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
              <a
                href={figure.video ?? figure.src}
                target="_blank"
                rel="noopener"
                className={iconButton}
                aria-label={labels.original}
                title={labels.original}
              >
                <ExternalLink aria-hidden size={19} />
              </a>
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
            {/* biome-ignore lint/a11y/noStaticElementInteractions: pointer shortcut; the buttons and keys do the same */}
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: pointer shortcut; the buttons and keys do the same */}
            <div
              ref={stageRef}
              className={`absolute inset-0 overflow-hidden ${zoomed ? (panning ? "cursor-grabbing" : "cursor-zoom-out") : "touch-none"}`}
              onClick={(event) => onClick(event.clientX, event.clientY, event.target)}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={stopDragging}
            >
              {offsets.map((offset) => {
                const at = position + offset;
                const item = figures[indexOf(at)];
                const isCurrent = offset === 0;
                const isZoomed = isCurrent && zoomed;
                return (
                  <div
                    key={at}
                    ref={isCurrent ? slideRef : undefined}
                    inert={!isCurrent}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 ${isZoomed ? "flex touch-pan-x touch-pan-y overflow-auto overscroll-contain" : ""} ${pull ? "" : "duration-300 ease-out motion-safe:transition-[translate,opacity]"}`}
                    style={{
                      translate: `calc(${offset * 100}% + ${pullX}px) ${isCurrent ? pullY : 0}px`,
                      opacity: isCurrent ? Math.max(0.3, 1 - pullY / 500) : 1,
                    }}
                  >
                    {item.video ? (
                      <video
                        src={item.video}
                        poster={item.src}
                        width={item.width}
                        height={item.height}
                        aria-label={item.alt}
                        controls
                        // Gallery videos are silent screen recordings, so there is nothing to caption.
                        muted
                        playsInline
                        preload="none"
                        className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full pointer-fine:max-w-[calc(100%-10rem)]"
                      />
                    ) : (
                      <>
                        {/* The size from the page is there at once, until the sharp one arrives. */}
                        {isSmall(item) || isZoomed ? null : (
                          <Image
                            src={item.src}
                            width={item.width}
                            height={item.height}
                            alt=""
                            loading="eager"
                            sizes={gridSizes(item)}
                            draggable={false}
                            className={fitted}
                          />
                        )}
                        <Image
                          data-picture
                          src={item.src}
                          width={item.width}
                          height={item.height}
                          alt={item.alt}
                          loading="eager"
                          unoptimized={isSmall(item)}
                          sizes={isZoomed ? `${zoomWidth}px` : fitSizes(item)}
                          draggable={false}
                          style={isZoomed ? { width: zoomWidth } : undefined}
                          className={
                            isZoomed
                              ? "m-auto h-auto max-w-none shrink-0 select-none"
                              : `${fitted} cursor-zoom-in`
                          }
                        />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {total > 1 ? (
              <>
                {/* Touch screens swipe or tap a thumbnail, which leaves the picture more room. */}
                <button
                  type="button"
                  onClick={() => show(position - 1)}
                  className={`${iconButton} absolute top-1/2 left-5 -translate-y-1/2 pointer-coarse:hidden`}
                  aria-label={labels.previous}
                  title={labels.previous}
                >
                  <ChevronLeft aria-hidden size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => show(position + 1)}
                  className={`${iconButton} absolute top-1/2 right-5 -translate-y-1/2 pointer-coarse:hidden`}
                  aria-label={labels.next}
                  title={labels.next}
                >
                  <ChevronRight aria-hidden size={22} />
                </button>
              </>
            ) : null}
          </div>

          {/* Always room for two lines, so the picture keeps its place. */}
          <p className="mx-auto grid min-h-18 max-w-3xl place-items-center px-4 py-2 text-center text-balance text-muted">
            {figure.caption}
          </p>
          {total > 1 ? (
            <nav aria-label={labels.all} className="pb-3 [@media(max-height:32rem)]:hidden">
              <div
                ref={stripRef}
                className="relative flex gap-2 overflow-x-auto px-3 py-1 [scrollbar-width:none] *:first:ml-auto *:last:mr-auto"
              >
                {figures.map((item, at) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => show(position - index + at)}
                    aria-label={`${nameOf(at)}: ${item.caption}`}
                    aria-current={at === index ? "true" : undefined}
                    className="relative h-14 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 border-transparent opacity-60 transition-opacity hover:opacity-100 aria-current:border-accent aria-current:opacity-100"
                  >
                    <Image
                      src={item.src}
                      width={item.width}
                      height={item.height}
                      alt=""
                      unoptimized={isSmall(item)}
                      sizes="96px"
                      draggable={false}
                      className="h-full w-auto min-w-6"
                    />
                    {item.video ? (
                      <Play
                        aria-hidden
                        size={18}
                        fill="currentColor"
                        className="absolute inset-0 m-auto text-accent"
                      />
                    ) : null}
                  </button>
                ))}
              </div>
            </nav>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
