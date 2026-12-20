// Fantasy Football ZA has no screens to show yet, so its picture is a title
// card: the name set large, over faint pitch markings.
export function FfzaCard({ large = false }: { large?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-ink">
      <Pitch />
      <div className="relative text-center">
        <p
          className={`font-display font-semibold leading-[0.95] tracking-[-0.02em] text-paper ${
            large ? "text-[2.5rem] sm:text-6xl lg:text-[5.5rem]" : "text-[2.75rem]"
          }`}
        >
          Fantasy
          <br />
          Football <span className="text-clay-light">ZA</span>
        </p>
        <p className={`font-mono uppercase tracking-[0.18em] text-haze ${large ? "mt-4 text-[11px] lg:mt-6 lg:text-[13px]" : "mt-4 text-[11px]"}`}>
          For the PSL
        </p>
      </div>
    </div>
  );
}

/** Half-way line, centre circle and both penalty boxes, barely there. */
function Pitch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full text-paper/[0.07]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="20" y="20" width="360" height="220" />
      <line x1="200" y1="20" x2="200" y2="240" />
      <circle cx="200" cy="130" r="34" />
      <circle cx="200" cy="130" r="2.5" fill="currentColor" />
      <rect x="20" y="80" width="46" height="100" />
      <rect x="20" y="106" width="16" height="48" />
      <rect x="334" y="80" width="46" height="100" />
      <rect x="364" y="106" width="16" height="48" />
    </svg>
  );
}
