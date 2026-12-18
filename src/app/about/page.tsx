import type { Metadata } from "next";
import { BuildingNote } from "@/components/BuildingNote";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="About" intro="I'm Ulikhaya. I like building things people actually use." />
      <BuildingNote what="The scroll story, the sticker drawer and quick facts arrive in phase 2." />
    </>
  );
}
