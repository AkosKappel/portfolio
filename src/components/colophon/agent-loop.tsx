"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workflowIcons } from "@/components/home/workflow-icons";
import type { WorkflowStep } from "@/content/types";

type Node = { name: string; detail: string };

export type AgentLoopText = {
  label: string;
  harnessTitle: string;
  next: string;
  steps: Record<WorkflowStep["id"], string>;
  harness: Node[];
};

/*
  The homepage's workflow steps, told from the agent's side. Like the homepage walkthrough,
  the active step's progress line is a CSS animation (`.wf-progress`) and the next step
  starts when it ends; hovering, keyboard focus, scrolling away, the pause button and reduced
  motion all stop it.
*/
export function AgentLoop({
  steps,
  text,
  pauseLabel,
  playLabel,
}: {
  steps: { id: WorkflowStep["id"]; title: string }[];
  text: AgentLoopText;
  pauseLabel: string;
  playLabel: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={rootRef}
      aria-label={text.label}
      className="wf grid gap-6 rounded-xl border border-line bg-surface p-5 text-base md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
      data-paused={paused || !visible ? "" : undefined}
    >
      <div>
        <ol className="border-t border-line">
          {steps.map((step, index) => {
            const isActive = index === active;
            const Icon = workflowIcons[step.id];
            return (
              <li
                key={step.id}
                aria-current={isActive ? "step" : undefined}
                className="relative border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex w-full items-center gap-3 py-2.5 text-left transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                      isActive
                        ? "border-accent bg-accent text-on-accent"
                        : "border-line bg-paper text-accent group-hover:border-accent"
                    }`}
                  >
                    <Icon aria-hidden size={16} />
                  </span>
                  <span className="font-semibold">{step.title}</span>
                  <span className="ml-auto font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 pl-11 text-sm text-muted">{text.steps[step.id]}</p>
                  </div>
                </div>
                {isActive ? (
                  <span
                    key={active}
                    aria-hidden
                    className="wf-progress absolute -bottom-px left-0 h-0.5 w-full origin-left bg-accent"
                    onAnimationEnd={() => setActive((index + 1) % steps.length)}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw aria-hidden size={14} />
            {text.next}
          </span>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="inline-flex items-center gap-2 hover:text-ink motion-reduce:hidden"
          >
            {paused ? <Play aria-hidden size={14} /> : <Pause aria-hidden size={14} />}
            {paused ? playLabel : pauseLabel}
          </button>
        </div>
      </div>
      <div className="self-start rounded-lg bg-accent-soft/60 p-4">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">
          {text.harnessTitle}
        </p>
        <ul className="mt-3 grid gap-3">
          {text.harness.map((item) => (
            <li key={item.name} className="text-sm">
              <span className="block font-semibold">{item.name}</span>
              <span className="text-muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
