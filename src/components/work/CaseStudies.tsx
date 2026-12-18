"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/content/projects";
import { ArrowRight, ArrowUpRight } from "../Icons";
import { FfzaDiagram } from "../FfzaDiagram";
import { Status } from "../Status";
import { ToolIcons } from "../ToolIcons";

// One case study at a time, chosen with proper tabs: arrow keys, Home and End
// move between projects, and screen readers announce which one is selected.
export function CaseStudies() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[index];
  const next = (index + 1) % projects.length;

  const select = (i: number, focus = false) => {
    setIndex(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const n = projects.length;
    const to = { ArrowRight: (index + 1) % n, ArrowLeft: (index + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(to, true);
  };

  return (
    <section aria-label="Projects" className="relative pb-14 pl-6 lg:pb-32 lg:pl-14">
      <span aria-hidden="true" className="absolute top-2.5 -left-1 size-[9px] rounded-full bg-clay lg:top-3" />

      <div
        role="tablist"
        aria-label="Projects"
        onKeyDown={onKey}
        className="-mr-6 mb-7 flex gap-6 overflow-x-auto border-b border-sand pr-6 [scrollbar-width:none] lg:mr-0 lg:mb-12 lg:gap-10 lg:pr-0"
      >
        {projects.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === index}
            aria-controls="case-study"
            tabIndex={i === index ? 0 : -1}
            onClick={() => select(i)}
            className={`-mb-px flex flex-none cursor-pointer flex-col items-start gap-1 border-b-[3px] pb-3.5 text-left transition-colors lg:pb-[18px] ${
              i === index ? "border-clay text-ink" : "border-transparent text-slate hover:text-ink"
            }`}
          >
            <span className="font-display text-xl leading-[1.1] font-semibold tracking-[-0.02em] whitespace-nowrap lg:text-[1.625rem]">{t.name}</span>
            <Status status={t.status} className="font-medium text-slate" />
          </button>
        ))}
      </div>

      <div key={p.id} id="case-study" role="tabpanel" aria-labelledby={`tab-${p.id}`} tabIndex={0} className="settle flex flex-col gap-7 outline-offset-8 lg:gap-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="flex flex-col gap-2.5">
            <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[3.5rem]">{p.name}</h2>
            <p className="text-[0.9375rem] text-slate lg:text-[1.0625rem]">{p.meta}</p>
          </div>
          <a href={p.link.href} className="inline-flex min-h-11 items-center gap-2 self-start text-base font-medium no-underline hover:text-clay lg:self-auto lg:text-[1.0625rem]">
            {p.link.label}
            <ArrowUpRight size={20} />
          </a>
        </div>

        <ToolIcons tools={p.tools} size={22} className="gap-4" />

        <div aria-hidden="true" className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-ink shadow-[0_0_0_1px_var(--color-sand)]">
          {p.visual.kind === "image" ? (
            <Image src={p.visual.src} alt="" fill sizes="(min-width: 1024px) 1016px, 100vw" className="object-cover object-top" />
          ) : (
            <FfzaDiagram large />
          )}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <section aria-labelledby="problem-title">
            <h3 id="problem-title" className="mb-2.5 font-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.02em] lg:mb-3.5 lg:text-[1.75rem]">
              The problem
            </h3>
            <p className="text-base leading-relaxed text-body lg:text-[1.1875rem]">{p.problem}</p>
          </section>
          <section aria-labelledby="built-title">
            <h3 id="built-title" className="mb-2.5 font-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.02em] lg:mb-3.5 lg:text-[1.75rem]">
              What I built
            </h3>
            <ul className="border-t border-sand">
              {p.built.map((b) => (
                <li key={b} className="relative border-b border-sand py-3 pl-[22px] text-[0.9375rem] text-body lg:text-[1.0625rem]">
                  <span aria-hidden="true" className="absolute top-[21px] left-0.5 h-0.5 w-2 bg-clay" />
                  {b}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="decisions-title">
          <h3 id="decisions-title" className="mb-2.5 font-display text-[1.375rem] leading-[1.15] font-semibold tracking-[-0.02em] lg:mb-3.5 lg:text-[1.75rem]">
            Decisions I&apos;m proud of
          </h3>
          <div className="grid lg:grid-cols-3 lg:gap-10">
            {p.decisions.map((d) => (
              <div key={d.title} className="border-t-2 border-ink pt-4 pb-5 lg:pb-0">
                <p className="mb-2 font-display text-lg leading-tight font-semibold tracking-[-0.01em] lg:text-xl">{d.title}</p>
                <p className="text-[0.9375rem] leading-relaxed text-body lg:text-base">{d.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-end border-t border-sand pt-4">
          <button
            type="button"
            onClick={() => select(next, true)}
            className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 font-display text-lg font-semibold lg:text-[1.375rem]"
          >
            Next: {projects[next].name}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
