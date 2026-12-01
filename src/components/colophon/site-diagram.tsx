import { ArrowDown, ArrowRight, FileCode2, Globe, Mail, MessageCircle, Server } from "lucide-react";
import { Fragment } from "react";

type Node = { name: string; detail: string };

export type SiteDiagramText = {
  label: string;
  build: string;
  runtime: string;
  content: Node;
  next: Node;
  cdn: Node;
  form: Node;
  status: Node;
  chat: Node;
  caption: string;
};

const heading = "text-xs font-medium tracking-wide text-muted uppercase";

/** The site's architecture: a build-time chain and the optional runtime calls. */
export function SiteDiagram({ text }: { text: SiteDiagramText }) {
  const chain = [
    { ...text.content, Icon: FileCode2 },
    { ...text.next, Icon: Server },
    { ...text.cdn, Icon: Globe },
  ];
  const calls = [
    { ...text.form, Icon: Mail },
    { ...text.status, Icon: Server },
    { ...text.chat, Icon: MessageCircle },
  ];
  return (
    <figure
      aria-label={text.label}
      className="rounded-xl border border-line bg-surface p-5 text-base"
    >
      <p className={heading}>{text.build}</p>
      <ol className="mt-3 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {chain.map(({ name, detail, Icon }, index) => (
          <Fragment key={name}>
            {index > 0 ? (
              <li aria-hidden className="flex justify-center text-accent">
                <ArrowDown size={18} className="md:hidden" />
                <ArrowRight size={18} className="hidden md:block" />
              </li>
            ) : null}
            <li className="flex-1 rounded-lg border border-accent/40 bg-accent-soft px-4 py-3">
              <span className="flex items-center gap-2 font-semibold">
                <Icon aria-hidden size={16} className="text-accent" />
                {name}
              </span>
              <span className="block text-sm text-muted">{detail}</span>
            </li>
          </Fragment>
        ))}
      </ol>
      <p className={`mt-6 ${heading}`}>{text.runtime}</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {calls.map(({ name, detail, Icon }) => (
          <li key={name} className="rounded-lg border border-line px-4 py-3">
            <span className="flex items-center gap-2 font-semibold">
              <Icon aria-hidden size={16} className="text-accent" />
              {name}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <ArrowRight aria-hidden size={14} className="shrink-0" />
              {detail}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted">{text.caption}</figcaption>
    </figure>
  );
}
