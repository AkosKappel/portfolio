"use client";

import { Play } from "lucide-react";
import { type ReactNode, useRef } from "react";

/**
 * Refills the bars inside it on request. Every bar with `data-ms` takes that many
 * milliseconds, so the measured wait can be felt. Without scripts, in print and with
 * reduced motion there is no button and the bars stay full.
 */
export function ReplayBars({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function replay() {
    for (const bar of ref.current?.querySelectorAll<HTMLElement>("[data-ms]") ?? []) {
      for (const running of bar.getAnimations()) running.cancel();
      bar.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], {
        duration: Number(bar.dataset.ms),
      });
    }
  }

  return (
    <div ref={ref}>
      <button
        type="button"
        onClick={replay}
        className="button-outline mt-4 text-sm motion-reduce:hidden noscript:hidden print:hidden"
      >
        <Play aria-hidden size={14} />
        {label}
      </button>
      {children}
    </div>
  );
}
