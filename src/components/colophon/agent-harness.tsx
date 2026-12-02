import { FileText, History, type LucideIcon, RefreshCw, ShieldCheck, Target } from "lucide-react";

type Part = { id: string; name: string; purpose: string; items: string[] };

export type AgentHarnessText = { label: string; band: string; caption: string; parts: Part[] };

const icons: Record<string, LucideIcon> = {
  instructions: FileText,
  state: History,
  verification: ShieldCheck,
  scope: Target,
  lifecycle: RefreshCw,
};

/** The five parts of the setup an agent works in, each with the files and tools behind it. */
export function AgentHarness({ text }: { text: AgentHarnessText }) {
  return (
    <figure aria-label={text.label} className="text-base">
      <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface sm:flex-row">
        <p
          aria-hidden
          className="bg-accent px-4 py-2 text-center text-xs font-semibold tracking-[0.3em] text-on-accent uppercase sm:px-2 sm:py-4 sm:[writing-mode:vertical-rl] sm:rotate-180"
        >
          {text.band}
        </p>
        <dl className="flex-1 divide-y divide-line">
          {text.parts.map((part) => {
            const Icon = icons[part.id] ?? FileText;
            return (
              <div
                key={part.id}
                className="grid gap-x-4 gap-y-2 px-4 py-4 transition-colors hover:bg-accent-soft/50 sm:grid-cols-[13rem_1fr] sm:px-5"
              >
                <dt className="flex items-start gap-3">
                  <Icon aria-hidden size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-semibold">{part.name}</span>
                    <span className="block text-sm text-muted">{part.purpose}</span>
                  </span>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5 sm:pt-0.5">
                    {part.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{text.caption}</figcaption>
    </figure>
  );
}
