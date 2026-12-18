"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "../Icons";
import { FfzaDiagram } from "../FfzaDiagram";
import { ToolIcons } from "../ToolIcons";

// The Work list on Home. On desktop, pointing at or tabbing to a project
// swaps the picture beside the list; phones just get the list.
export function WorkPreview() {
  const [active, setActive] = useState(projects[0].id);
  const shown = projects.find((p) => p.id === active) ?? projects[0];

  return (
    <div className="grid items-start gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <ul className="border-t border-sand">
          {projects.map((p) => (
            <li key={p.id} className="border-b border-sand" onMouseEnter={() => setActive(p.id)}>
              <a href={p.link.href} onFocus={() => setActive(p.id)} className="block py-6 no-underline">
                <span className="flex items-center justify-between gap-4">
                  <span
                    className={`font-display text-[1.375rem] leading-[1.15] font-medium tracking-[-0.02em] transition-colors lg:text-[1.75rem] ${
                      p.id === active ? "lg:text-clay" : ""
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className="flex flex-none items-center gap-3.5 text-sm font-semibold">
                    {p.status}
                    <ArrowUpRight size={22} />
                  </span>
                </span>
                <span className="mt-1.5 block text-base text-body lg:text-[1.0625rem]">{p.line}</span>
                <ToolIcons tools={p.tools} className="mt-3" />
              </a>
            </li>
          ))}
        </ul>
        <Link href="/work" className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-base font-medium no-underline hover:text-clay">
          See all work
          <ArrowUpRight />
        </Link>
      </div>

      <div aria-hidden="true" className="sticky top-8 hidden lg:block">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E9E2D3] shadow-[0_0_0_1px_var(--color-sand)]">
          {shown.visual.kind === "image" ? (
            <Image key={shown.id} src={shown.visual.src} alt="" fill sizes="460px" className="settle object-cover object-top" />
          ) : (
            <div key={shown.id} className="settle absolute inset-0">
              <FfzaDiagram />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
