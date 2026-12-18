import type { includedInEveryBuild } from "@/content/services";

type Name = (typeof includedInEveryBuild)[number]["icon"];

// Line glyphs for "In every build"
const glyphs: Record<Name, React.ReactNode> = {
  device: (
    <>
      <rect x="3" y="4" width="13" height="10" rx="1.5" />
      <rect x="15" y="9" width="6" height="11" rx="1.5" />
      <path d="M7 18h5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 18.5l1.3-3.6A7.5 7.5 0 1 1 8.6 18z" />
      <path d="M9 10.5h6M9 13.5h4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5" />
    </>
  ),
  browser: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9h18" />
      <circle cx="6.5" cy="6.8" r=".6" />
      <circle cx="9" cy="6.8" r=".6" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="M20.5 16l-5-5-8 8.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="1.5" />
      <rect x="4" y="13" width="16" height="7" rx="1.5" />
      <path d="M8 7.5h.01M8 16.5h.01" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
};

export function IncludedIcon({ name }: { name: Name }) {
  return (
    <span aria-hidden="true" className="grid size-11 flex-none place-items-center rounded-xl bg-paper-warm text-clay">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {glyphs[name]}
      </svg>
    </span>
  );
}
