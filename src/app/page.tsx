import { BuildingNote } from "@/components/BuildingNote";
import { PageHero } from "@/components/PageHero";

export default function HomePage() {
  return (
    <>
      <PageHero
        title="Ulikhaya"
        intro="Software developer and founder in KwaZulu-Natal. I'm currently in the last year of studying Software Development and shipping products for small businesses and student consumers."
      />
      <BuildingNote what="The home page, with the portrait hero, Ventures and the Work preview, arrives in phase 2." />
    </>
  );
}
