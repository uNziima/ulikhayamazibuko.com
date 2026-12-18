"use client";

import { useState } from "react";
import { marqueeTools } from "@/content/tools";
import { ToolMark } from "../ToolIcons";

// Tools I build with, sliding past. Anything that moves for more than five
// seconds needs a way to stop it (WCAG 2.2.2), hence the pause button.
export function ToolMarquee() {
  const [paused, setPaused] = useState(false);

  const row = (echo: boolean) => (
    <ul
      aria-label={echo ? undefined : "Tools and languages"}
      aria-hidden={echo || undefined}
      className={`flex gap-9 pr-9 ${echo ? "marquee-echo" : ""}`}
    >
      {marqueeTools.map((t) => (
        <li key={t} className="inline-flex min-h-11 items-center gap-2.5 text-sm font-medium whitespace-nowrap text-body">
          <ToolMark tool={t} className="text-slate" />
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-6 mb-8 flex items-center gap-3">
      <div className="marquee min-w-0 flex-1" data-paused={paused}>
        <div className="marquee-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label="Pause the moving tool row"
        className="marquee-toggle grid size-11 flex-none cursor-pointer place-items-center rounded-full border border-sand bg-paper text-ink"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M3 1.5v11l9-5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} />
        </svg>
      </button>
    </div>
  );
}
