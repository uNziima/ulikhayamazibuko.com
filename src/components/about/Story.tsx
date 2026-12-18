"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, darkChapters } from "@/content/about";
import { ChapterDrawing } from "./ChapterDrawing";

// "My story so far". As you scroll, the chapter nearest the middle of the
// drawing stage (or of the screen, on phones) becomes active and its drawing
// plays. On desktop the drawings sit in one sticky stage beside the text.
export function Story() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const pick = () => {
      ticking = false;
      const items = listRef.current?.querySelectorAll<HTMLElement>("[data-ch]");
      if (!items?.length) return;
      const stage = stageRef.current;
      const visibleStage = stage && stage.offsetParent !== null ? stage.getBoundingClientRect() : null;
      const y = visibleStage ? visibleStage.top + visibleStage.height / 2 : window.innerHeight / 2;
      let best = 0;
      let bestDistance = Infinity;
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - y);
        if (d < bestDistance) {
          bestDistance = d;
          best = Number(el.dataset.ch);
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(pick);
      }
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const stageDark = active < darkChapters;

  const chapter = (i: number) => {
    const c = chapters[i];
    const dark = i < darkChapters;
    return (
      <article key={c.title} data-ch={i} aria-labelledby={`ch-${i}`} className="flex flex-col justify-center gap-3.5 py-7 lg:min-h-[560px] lg:py-0">
        <div className={`mb-5 lg:hidden ${dark ? "tone-dark text-[#E9E6EE]" : "tone-light text-ink"}`}>
          <ChapterDrawing index={i} active={i === active} />
        </div>
        <h3 id={`ch-${i}`} className={`font-display text-[1.875rem] leading-[1.05] font-semibold tracking-[-0.03em] lg:text-[2.75rem] ${dark ? "text-paper" : "text-ink"}`}>
          {c.title}
        </h3>
        <p className={`text-[0.9375rem] lg:text-base ${dark ? "text-haze" : "text-slate"}`}>{c.when}</p>
        <p className={`max-w-[28em] text-base leading-relaxed lg:text-[1.1875rem] ${dark ? "text-mist" : "text-body"}`}>{c.text}</p>
      </article>
    );
  };

  return (
    <section aria-labelledby="story-title" className="story relative bg-paper">
      <div aria-hidden="true" className="pattern top-[1492px]! hidden [mask-image:linear-gradient(transparent,#000_200px)]! lg:block" />
      <h2 id="story-title" className="sr-only">
        My story so far
      </h2>
      <div className="relative mx-auto max-w-[1200px] lg:grid lg:grid-cols-2 lg:gap-20 lg:px-16 lg:pt-[72px] lg:pb-16 lg:pl-30">
        <div className="hidden lg:block">
          <div
            ref={stageRef}
            aria-hidden="true"
            className={`sticky top-[120px] h-[440px] transition-colors duration-500 ${stageDark ? "tone-dark text-[#E9E6EE]" : "tone-light text-ink"}`}
          >
            {chapters.map((c, i) => (
              <div key={c.title} className="absolute inset-0 grid place-items-center transition-opacity duration-500" style={{ opacity: i === active ? 1 : 0 }}>
                <div className="w-[440px]">
                  <ChapterDrawing index={i} active={i === active} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div ref={listRef}>
          <div className="bg-ink px-6 pt-6 pl-12 lg:bg-transparent lg:p-0">{chapters.slice(0, darkChapters).map((_, i) => chapter(i))}</div>
          <div aria-hidden="true" className="h-[200px] [background:linear-gradient(in_oklab,var(--color-ink),var(--color-paper))] lg:h-[300px] lg:bg-none!" />
          <div className="relative px-6 pb-6 pl-12 lg:p-0">
            <div aria-hidden="true" className="pattern [mask-image:linear-gradient(transparent,#000_160px)]! lg:hidden" />
            <div className="relative">{chapters.slice(darkChapters).map((_, i) => chapter(i + darkChapters))}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
