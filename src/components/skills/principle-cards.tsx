"use client";

import {
  Accessibility,
  ArrowRight,
  Bot,
  Braces,
  Container,
  Gauge,
  IterationCw,
  Languages,
  ListChecks,
  type LucideIcon,
  MousePointerClick,
  PencilRuler,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

const icons: Record<string, LucideIcon> = {
  agile: IterationCw,
  architecture: PencilRuler,
  apis: Braces,
  ux: MousePointerClick,
  a11y: Accessibility,
  security: ShieldCheck,
  quality: ListChecks,
  i18n: Languages,
  seo: Search,
  performance: Gauge,
  delivery: Container,
  ai: Bot,
};

type Principle = { id: string; title: string; summary: string; text: string };

/**
 * The "How I work" cards. Each opens its full text in a modal <dialog>, which traps focus,
 * closes on Esc or a click on the backdrop, and gives focus back to the card.
 */
export function PrincipleCards({
  principles,
  labels,
}: {
  principles: Principle[];
  labels: { more: string; close: string; agentsLink: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [openId, setOpenId] = useState<string>();
  const selected = principles.find((principle) => principle.id === openId);
  const SelectedIcon = selected ? (icons[selected.id] ?? ListChecks) : null;

  return (
    <>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => {
          const Icon = icons[principle.id] ?? ListChecks;
          return (
            <li key={principle.id} className="reveal">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpenId(principle.id);
                  dialogRef.current?.showModal();
                }}
                className="group flex h-full w-full flex-col items-start rounded-xl border border-line bg-surface p-5 text-left transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_0_0_1px_var(--accent),0_12px_28px_-16px_var(--accent)] focus-visible:border-accent motion-reduce:hover:translate-y-0"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                  <Icon aria-hidden size={20} />
                </span>
                <span className="mt-3 text-lg font-semibold">{principle.title}</span>
                <span className="mt-1 text-muted">{principle.summary}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm text-accent">
                  {labels.more}
                  <ArrowRight
                    aria-hidden
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop click is a mouse shortcut; Esc already closes a modal dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(34rem,calc(100vw-2rem))] max-w-none rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm open:animate-[wf-scene_150ms_ease-out] motion-reduce:open:animate-none"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setOpenId(undefined)}
      >
        {selected && SelectedIcon ? (
          <div className="p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-on-accent">
                <SelectedIcon aria-hidden size={20} />
              </span>
              <h2 id={titleId} className="flex-1 pt-1.5 text-xl font-semibold">
                {selected.title}
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={labels.close}
                title={labels.close}
                className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
              >
                <X aria-hidden size={18} />
              </button>
            </div>
            <p className="mt-4 font-medium">{selected.summary}</p>
            <p className="mt-2 text-muted">{selected.text}</p>
            {selected.id === "ai" ? (
              <Link
                href="/colophon#agents"
                className="link mt-4 inline-block"
                onClick={() => dialogRef.current?.close()}
              >
                {labels.agentsLink}
              </Link>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
