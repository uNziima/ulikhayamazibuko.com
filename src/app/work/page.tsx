import type { Metadata } from "next";
import { openGraphFor } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { PaperFlow } from "@/components/PaperFlow";
import { CaseStudies } from "@/components/work/CaseStudies";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: KwaBafundi, Fantasy Football ZA and Rosebank International Cup. The problem, what I built and the decisions behind it.",
  alternates: { canonical: "/work" },
  openGraph: openGraphFor("/work"),
};

export default function WorkPage() {
  return (
    <>
      <PageHero title="Work" intro="Three projects, from a live platform to a prototype. Each one taught me something the next one needed." />
      <PaperFlow>
        <CaseStudies />
      </PaperFlow>
    </>
  );
}
