import type { Status as StatusName } from "@/content/projects";

// Status shown as a shape and a word, never colour alone: a filled Clay dot
// for Live, a ring for Building, a small square for Prototype.
const marks: Record<StatusName, string> = {
  Live: "size-2 rounded-full bg-clay",
  Building: "size-2 rounded-full border-2 border-ink",
  Prototype: "size-2 rounded-[2px] border-2 border-slate",
};

export function Status({ status, className = "" }: { status: StatusName; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${className}`}>
      <span aria-hidden="true" className={marks[status]} />
      {status}
    </span>
  );
}
