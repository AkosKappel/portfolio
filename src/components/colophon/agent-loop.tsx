"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";

type Node = { name: string; detail: string };

export type AgentLoopText = {
  label: string;
  hint: string;
  next: string;
  steps: Node[];
  harness: Node[];
};

/** The loop every change goes through, with the parts of the setup that hold it together. */
export function AgentLoop({ text }: { text: AgentLoopText }) {
  const [active, setActive] = useState(0);
  const step = text.steps[active];
  return (
    <figure
      aria-label={text.label}
      className="rounded-xl border border-line bg-surface p-5 text-base"
    >
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-2">
        {text.steps.map((item, index) => (
          <li key={item.name} className="flex items-center gap-1">
            <button
              type="button"
              aria-pressed={index === active}
              aria-controls="agent-loop-detail"
              onClick={() => setActive(index)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm transition-colors hover:bg-accent-soft aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              <span className="font-semibold tabular-nums">{index + 1}</span>
              {item.name}
            </button>
            {index < text.steps.length - 1 ? (
              <ArrowRight aria-hidden size={16} className="text-muted" />
            ) : null}
          </li>
        ))}
      </ol>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
        <RotateCcw aria-hidden size={14} />
        {text.next}
      </p>
      <p
        id="agent-loop-detail"
        aria-live="polite"
        className="mt-4 rounded-lg border border-accent/40 bg-accent-soft px-4 py-3"
      >
        <span className="font-semibold">{step.name}: </span>
        {step.detail}
      </p>
      <ul className="mt-5 grid gap-2 border-t border-line pt-5 sm:grid-cols-3">
        {text.harness.map((item) => (
          <li key={item.name} className="text-sm">
            <span className="block font-semibold">{item.name}</span>
            <span className="text-muted">{item.detail}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted">{text.hint}</figcaption>
    </figure>
  );
}
