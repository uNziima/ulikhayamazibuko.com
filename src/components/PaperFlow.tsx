import type { ReactNode } from "react";

// The light middle of every page. One gradient runs from ink into paper and
// back to ink, the pattern drifts as you scroll, and a Clay rail fills down
// the left edge to show how far you've read.
export function PaperFlow({ children, startOnPaper = false }: { children: ReactNode; startOnPaper?: boolean }) {
  return (
    <div className="flow" data-start={startOnPaper ? "paper" : undefined}>
      <div aria-hidden="true" className="pattern" />
      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-16">
        <div aria-hidden="true" className="absolute top-3 bottom-0 left-6 w-px bg-sand lg:left-16">
          <div className="rail-fill absolute inset-0 bg-clay" />
        </div>
        {children}
      </div>
    </div>
  );
}

// A section on the rail: a Clay dot beside its heading, content indented
export function RailSection({
  id,
  title,
  lede,
  children,
  action,
  last = false,
}: {
  id: string;
  title: string;
  lede?: string;
  children: ReactNode;
  /** Something that sits on the heading's line, at the right (a button) */
  action?: ReactNode;
  last?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative scroll-mt-6 pl-6 lg:pl-14 ${last ? "pb-14 lg:pb-32" : "pb-22 lg:pb-36"}`}>
      <span aria-hidden="true" className="absolute top-[13px] -left-1 size-[9px] rounded-full bg-clay lg:top-[18px]" />
      <div className="flex items-end justify-between gap-4">
        <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] lg:text-5xl">
          {title}
        </h2>
        {action}
      </div>
      {lede && <p className="mt-3 max-w-[34em] text-base text-body lg:mt-4 lg:text-[1.1875rem]">{lede}</p>}
      {children}
    </section>
  );
}
