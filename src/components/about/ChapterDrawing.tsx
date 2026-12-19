// Line drawings for each chapter of the About story. Strokes draw themselves
// in and the Clay pieces pop when a chapter becomes active (see globals.css);
// with reduced motion they simply appear finished.

const drawings = [
  // AdminDesk
  <>
    <rect className="dr" pathLength="1" x="70" y="46" width="260" height="226" rx="16" /><rect className="dr" pathLength="1" x="160" y="30" width="80" height="30" rx="8" />
<path className="dr" pathLength="1" d="M70 100H330M70 142H330M70 184H330M70 226H330" /><path className="dr" pathLength="1" d="M140 100V272M210 100V272M280 100V272" />
<rect className="pop accf" x="148" y="108" width="54" height="26" rx="4" style={{ animationDelay: ".5s" }} /><rect className="pop accf" x="218" y="150" width="54" height="26" rx="4" style={{ animationDelay: ".7s" }} /><rect className="pop accf" x="148" y="192" width="54" height="26" rx="4" style={{ animationDelay: ".9s" }} /><rect className="pop accf" x="288" y="234" width="34" height="26" rx="4" style={{ animationDelay: "1.1s" }} />
<path className="dr" pathLength="1" d="M86 121h38M86 163h30M86 205h40M86 247h26" />
  </>,
  // FinancialManagement
  <>
    <path className="dr" pathLength="1" d="M60 262H340M60 262V50" />
<rect className="dr" pathLength="1" x="92" y="196" width="36" height="66" rx="4" /><rect className="dr" pathLength="1" x="148" y="164" width="36" height="98" rx="4" /><rect className="pop accf" x="204" y="132" width="36" height="130" rx="4" style={{ animationDelay: ".6s" }} /><rect className="pop accf" x="260" y="96" width="36" height="166" rx="4" style={{ animationDelay: ".8s" }} />
<path className="dr" pathLength="1" d="M96 150L166 122L222 98L290 60" strokeDasharray="6 8" />
<path className="dr acc" pathLength="1" d="M298 40l14 14-14 14M334 40l-14 14 14 14" style={{ animationDelay: "1s" }} />
  </>,
  // TheSwitch
  <>
    <rect className="dr" pathLength="1" x="50" y="40" width="300" height="222" rx="16" /><path className="dr" pathLength="1" d="M50 80H350" />
<circle className="pop accf" cx="74" cy="60" r="6" /><circle className="pop" cx="94" cy="60" r="6" fill="currentColor" opacity=".35" style={{ animationDelay: ".1s" }} /><circle className="pop" cx="114" cy="60" r="6" fill="currentColor" opacity=".35" style={{ animationDelay: ".2s" }} />
<path className="dr" pathLength="1" d="M78 112h120M98 140h160M98 168h96M78 196h70" /><path className="dr acc" pathLength="1" d="M118 224h134" style={{ animationDelay: ".6s" }} />
<rect className="blink accf" x="258" y="214" width="10" height="20" rx="2" />
<path className="dr" pathLength="1" d="M262 108c0-14 12-24 26-24 11 0 20 6 24 15 13 0 22 9 22 20s-9 20-22 20h-48c-11 0-20-9-20-20 0-6 3-11 8-14" style={{ animationDelay: ".4s" }} />
  </>,
  // FirstSystems
  <>
    <rect className="dr" pathLength="1" x="40" y="34" width="116" height="232" rx="20" />
<rect className="pop" x="56" y="70" width="70" height="26" rx="10" fill="currentColor" opacity=".25" style={{ animationDelay: ".3s" }} /><rect className="pop accf" x="74" y="106" width="66" height="26" rx="10" style={{ animationDelay: ".5s" }} /><rect className="pop" x="56" y="142" width="80" height="26" rx="10" fill="currentColor" opacity=".25" style={{ animationDelay: ".7s" }} />
<path className="dr" pathLength="1" d="M166 150h34m-10-10l10 10-10 10" style={{ animationDelay: ".8s" }} />
<rect className="dr" pathLength="1" x="210" y="104" width="76" height="92" rx="10" style={{ animationDelay: ".9s" }} /><path className="dr" pathLength="1" d="M224 126h48M224 146h36M224 166h44" style={{ animationDelay: "1s" }} />
<path className="dr" pathLength="1" d="M296 150h22m-10-10l10 10-10 10" style={{ animationDelay: "1.1s" }} />
<rect className="dr" pathLength="1" x="326" y="96" width="50" height="108" rx="6" style={{ animationDelay: "1.2s" }} /><path className="dr" pathLength="1" d="M326 132h50M326 168h50M351 96v108" style={{ animationDelay: "1.3s" }} />
  </>,
  // KwaBafundiMap
  <>
    <rect className="dr" pathLength="1" x="30" y="30" width="340" height="240" rx="18" />
<path className="dr" pathLength="1" d="M30 190C110 170 150 110 230 104S340 60 370 70" /><path className="dr" pathLength="1" d="M120 30C130 110 110 190 150 270" strokeDasharray="5 7" /><path className="dr" pathLength="1" d="M30 96H200" opacity=".5" />
<path className="pop accf" d="M232 72c-14 0-24 10-24 23 0 17 24 39 24 39s24-22 24-39c0-13-10-23-24-23zm0 32a9 9 0 110-18 9 9 0 010 18z" style={{ animationDelay: ".6s" }} />
<circle className="pop accf" cx="96" cy="214" r="7" style={{ animationDelay: ".8s" }} /><circle className="pop accf" cx="300" cy="190" r="7" style={{ animationDelay: ".9s" }} />
<rect className="pop" x="196" y="168" width="150" height="80" rx="12" fill="currentColor" opacity=".08" style={{ animationDelay: "1s" }} />
<rect className="dr" pathLength="1" x="196" y="168" width="150" height="80" rx="12" style={{ animationDelay: "1s" }} /><path className="dr" pathLength="1" d="M212 216l20-18 20 18v20h-40z" style={{ animationDelay: "1.1s" }} /><path className="dr" pathLength="1" d="M266 196h56M266 216h40" style={{ animationDelay: "1.2s" }} />
<path className="dr acc" pathLength="1" d="M318 228l6 6 12-12" style={{ animationDelay: "1.3s" }} />
  </>,
  // WhatsNext
  <>
    <path className="dr" pathLength="1" d="M30 236H370" opacity=".5" />
<path className="dr" pathLength="1" d="M50 270C120 260 110 200 180 196S260 160 280 120 300 80 320 76" strokeDasharray="2 10" strokeLinecap="round" />
<path className="dr" pathLength="1" d="M320 120V40" style={{ animationDelay: ".8s" }} /><path className="pop accf" d="M320 40l44 14-44 14z" style={{ animationDelay: "1.1s" }} />
<circle className="pop accf" cx="50" cy="270" r="7" />
<path className="dr" pathLength="1" d="M90 120l40-16 40 16-40 16zM108 128v18c12 8 32 8 44 0v-18" style={{ animationDelay: ".4s" }} />
  </>,
];

export function ChapterDrawing({ index, active }: { index: number; active: boolean }) {
  return (
    <svg
      className={`ill block h-auto w-full overflow-visible ${active ? "on" : ""}`}
      viewBox="0 0 400 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[index]}
    </svg>
  );
}
