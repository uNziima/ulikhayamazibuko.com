import type { Metadata } from "next";
import { BuildingNote } from "@/components/BuildingNote";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        intro="UM Freelance is how I build for businesses. Websites for trades, professional services and growing businesses across South Africa, and the care that keeps them working after launch."
      />
      <BuildingNote what="Packages, the package helper, care plans, add-ons and bigger builds arrive in phase 2." />
    </>
  );
}
