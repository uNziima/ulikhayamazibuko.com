import type { Metadata } from "next";
import { BuildingNote } from "@/components/BuildingNote";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <PageHero title="Work" intro="Three projects, from a live platform to a prototype. Each one taught me something the next one needed." />
      <BuildingNote what="The case studies for KwaBafundi, Fantasy Football ZA and Rosebank International Cup arrive in phase 2." />
    </>
  );
}
