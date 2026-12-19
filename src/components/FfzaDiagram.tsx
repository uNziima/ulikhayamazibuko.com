// Fantasy Football ZA has no screens yet, so its picture is the thing it's
// proud of: the module boundary that keeps the scoring engine pure.
export function FfzaDiagram({ large = false }: { large?: boolean }) {
  return (
    <div className={`absolute inset-0 flex flex-col justify-center bg-ink font-mono text-paper ${large ? "gap-2.5 p-5 lg:gap-[18px] lg:p-12" : "gap-3.5 p-7"}`}>
      <div className={`flex flex-col rounded-xl border-[1.5px] border-paper/50 ${large ? "gap-2 px-3.5 py-3 lg:gap-4 lg:px-6 lg:py-[22px]" : "gap-3 px-5 py-4"}`}>
        <div>
          <p className={`font-bold ${large ? "text-[11px] lg:text-[15px]" : "text-[13px]"}`}>ffza-app</p>
          <p className={`mt-1 text-mist ${large ? "text-[10px] lg:text-sm" : "text-xs"}`}>HTTP routes (Javalin), config, data client, persistence</p>
        </div>
        <p className={`text-haze ${large ? "text-[10px] lg:text-[13px]" : "text-xs"}`}>depends on</p>
        <div className={`rounded-[10px] border-[1.5px] border-clay-light ${large ? "px-3 py-2.5 lg:px-5 lg:py-[18px]" : "px-4 py-3"}`}>
          <p className={`font-bold text-clay-light ${large ? "text-[11px] lg:text-[15px]" : "text-[13px]"}`}>ffza-scoring</p>
          <p className={`mt-1 text-mist ${large ? "text-[10px] lg:text-sm" : "text-xs"}`}>Scoring engine. No dependencies, no database.</p>
        </div>
      </div>
      <p className={`text-haze ${large ? "text-[10px] lg:text-sm" : "text-xs"}`}>
        $ mvn clean verify&nbsp; <span className="text-clay-light">BUILD SUCCESS</span>
      </p>
    </div>
  );
}
