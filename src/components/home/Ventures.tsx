import Image from "next/image";
import Link from "next/link";
import { ventures } from "@/content/projects";
import { ArrowUpRight } from "../Icons";
import { RailSection } from "../PaperFlow";
import { Status } from "../Status";

export function Ventures() {
  return (
    <RailSection id="ventures" title="Ventures">
      <ul className="mt-8 grid gap-14 lg:mt-10 lg:grid-cols-2 lg:gap-16">
        {ventures.map((v) => (
          <li key={v.id} className="group relative flex flex-col gap-5">
            <div aria-hidden="true" className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-ink shadow-[0_0_0_1px_var(--color-sand)]">
              {v.image ? (
                <Image src={v.image.src} alt="" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015] group-focus-within:scale-[1.015]" />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <span className="um-mark h-[86px] w-[120px] text-paper" />
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-[1.75rem] leading-[1.1] font-medium tracking-[-0.02em] transition-colors group-hover:text-clay group-focus-within:text-clay lg:text-[2rem]">
                {v.name}
              </h3>
              <Status status={v.status} />
            </div>
            <p className="text-body">{v.line}</p>
            <div className="flex items-center gap-3.5">
              <Link
                href={v.href}
                aria-label={v.href.startsWith("http") ? `See ${v.name} live` : `See ${v.name}`}
                className="-ml-3 grid size-11 flex-none place-items-center hover:text-clay"
              >
                <ArrowUpRight size={22} />
              </Link>
              <span className="font-mono text-[13px] [overflow-wrap:anywhere] text-slate">{v.url}</span>
            </div>
          </li>
        ))}
      </ul>
    </RailSection>
  );
}
