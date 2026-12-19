import type { Metadata } from "next";
import Image from "next/image";
import { Story } from "@/components/about/Story";
import { StickerTray } from "@/components/about/StickerTray";
import { Download } from "@/components/Icons";
import { PaperFlow, RailSection } from "@/components/PaperFlow";
import { SayHi } from "@/components/SayHi";
import { aboutIntro, quickFacts } from "@/content/about";
import { openGraphFor, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "From an admin desk and two years of finance to founding KwaBafundi. Ulikhaya Mazibuko's story, the things he uses and loves, and quick facts.",
  alternates: { canonical: "/about" },
  openGraph: openGraphFor("/about"),
};

export default function AboutPage() {
  return (
    <>
      <div className="on-ink relative overflow-hidden bg-ink text-paper">
        <section
          aria-labelledby="about-title"
          className="relative z-10 mx-auto flex max-w-[1200px] flex-col lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-12 lg:px-16"
        >
          <div className="settle order-2 -mt-24 flex flex-col gap-[18px] px-6 pb-10 pl-12 lg:order-1 lg:mt-0 lg:gap-6 lg:px-0 lg:pt-[72px] lg:pb-24 lg:pl-14">
            <h1 id="about-title" className="font-display text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] lg:text-[4rem]">
              I&apos;m Ulikhaya. I like building things people actually use.
            </h1>
            <p className="max-w-[32em] text-base text-mist lg:text-xl">{aboutIntro}</p>
            <div className="mt-1 flex flex-col gap-3 lg:mt-2 lg:flex-row lg:flex-wrap">
              <a
                href={site.cvPath}
                download={site.cvDownloadName}
                className="flex h-14 items-center justify-between gap-2.5 rounded-xl bg-paper px-5 text-[1.0625rem] font-medium text-ink no-underline lg:inline-flex lg:h-[52px] lg:rounded-full lg:px-6 lg:text-base"
              >
                Download my CV
                <Download />
              </a>
              <SayHi variant="outline" align="left" />
            </div>
          </div>
          <Image
            src="/images/ulikhaya.webp"
            alt="Ulikhaya Mazibuko"
            width={940}
            height={1189}
            priority
            className="melt order-1 mx-auto mt-2 block aspect-[940/1189] w-[78%] object-cover lg:order-2 lg:mt-10 lg:w-full"
          />
        </section>
      </div>

      <Story />

      <PaperFlow startOnPaper>
        <StickerTray />
        <RailSection id="facts" title="Quick facts" last>
          <dl className="mt-6 grid lg:mt-8 lg:grid-cols-2 lg:gap-x-16">
            {quickFacts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1 border-t border-sand py-4">
                <dt className="text-[0.9375rem] text-slate">{f.label}</dt>
                <dd className="text-[1.0625rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <a href={site.cvPath} download={site.cvDownloadName} className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:text-clay">
            Download my CV (PDF)
            <Download />
          </a>
        </RailSection>
      </PaperFlow>
    </>
  );
}
