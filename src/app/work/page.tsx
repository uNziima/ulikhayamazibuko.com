import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PaperFlow } from "@/components/PaperFlow";
import { CaseStudies } from "@/components/work/CaseStudies";
import { LatestCommits } from "@/components/work/LatestCommits";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: KwaBafundi, Fantasy Football ZA and Rosebank International Cup. The problem, what I built and the decisions behind it.",
};

// Rendered on each request so Latest commits stays current. GitHub itself is
// only asked once an hour (see lib/github.ts).
export const dynamic = "force-dynamic";

export default function WorkPage() {
  return (
    <>
      <PageHero title="Work" intro="Three projects, from a live platform to a prototype. Each one taught me something the next one needed." />
      <PaperFlow>
        <CaseStudies />
        <LatestCommits />
      </PaperFlow>
    </>
  );
}
