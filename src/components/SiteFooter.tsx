import { socials } from "@/content/site";
import { SocialMark } from "./Icons";
import { SayHi } from "./SayHi";

// The closing ink band, the same on every page
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-6 pt-4 pb-16 lg:px-16 lg:pb-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:pl-14">
          <h2 className="max-w-[12ch] font-display text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[3.25rem]">
            Got something worth building?
          </h2>
          <div className="hidden lg:block">
            <SayHi variant="pill" opens="up" />
          </div>
          <div className="lg:hidden">
            <SayHi variant="block" opens="up" />
          </div>
        </div>
        <div className="mt-12 border-t border-ink-line pt-6 lg:ml-14">
          <ul className="flex gap-2" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="grid size-11 place-items-center hover:text-clay-light">
                  <SocialMark icon={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
