import { HomeHero } from "@/components/home/HomeHero";
import { ToolMarquee } from "@/components/home/ToolMarquee";
import { Ventures } from "@/components/home/Ventures";
import { WorkPreview } from "@/components/home/WorkPreview";
import { PaperFlow, RailSection } from "@/components/PaperFlow";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PaperFlow>
        <Ventures />
        <RailSection id="work" title="Work" last>
          <ToolMarquee />
          <WorkPreview />
        </RailSection>
      </PaperFlow>
    </>
  );
}
