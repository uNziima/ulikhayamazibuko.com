import { toolPaths } from "@/content/tools";

// A row of tool marks. Each mark is a labelled image, so screen readers hear
// "Built with: Java, Maven, Javalin" instead of nothing.
export function ToolIcons({ tools, size = 20, className = "" }: { tools: string[]; size?: number; className?: string }) {
  return (
    <ul aria-label="Built with" className={`flex flex-wrap gap-3.5 text-slate ${className}`}>
      {tools.map((t) => (
        <li key={t} title={t} className="inline-flex">
          <svg role="img" aria-label={t} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d={toolPaths[t]} />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function ToolMark({ tool, size = 20, className }: { tool: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={toolPaths[tool]} />
    </svg>
  );
}
