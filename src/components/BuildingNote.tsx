import { PaperFlow, RailSection } from "./PaperFlow";

// Temporary content while the page is built in phase 2. Only ever seen on the
// rebuild branch, never on the live site.
export function BuildingNote({ what }: { what: string }) {
  return (
    <PaperFlow>
      <RailSection id="building" title="Being built" lede={what} last>
        <span />
      </RailSection>
    </PaperFlow>
  );
}
