import type { ReactNode } from "react";

// The dark opening of the inner pages: the page name in large faint type
// behind a heading and a short intro
export function PageHero({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <div className="on-ink relative overflow-hidden bg-ink text-paper">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute top-3 -right-8 m-0 font-display text-[140px] leading-[0.8] font-semibold tracking-[-0.055em] whitespace-nowrap text-ink-raised select-none lg:-top-8 lg:-right-14 lg:text-[300px]"
      >
        {title}
      </p>
      <section aria-labelledby="page-title" className="settle relative mx-auto flex max-w-[1200px] flex-col gap-5 px-6 pt-18 pb-16 pl-12 lg:px-16 lg:pt-24 lg:pb-30 lg:pl-30">
        <h1 id="page-title" className="font-display text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[4rem]">
          {title}
        </h1>
        <p className="max-w-[31em] text-base text-mist lg:text-xl">{intro}</p>
        {children}
      </section>
    </div>
  );
}
