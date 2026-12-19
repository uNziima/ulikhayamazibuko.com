import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <PageHero title="Not found" intro="That page doesn't exist, or it moved when the site was rebuilt.">
      <Link href="/" className="mt-3 inline-flex h-12 items-center gap-3 self-start rounded-full bg-paper px-6 font-medium text-ink no-underline">
        Go to the home page
        <ArrowRight />
      </Link>
    </PageHero>
  );
}
