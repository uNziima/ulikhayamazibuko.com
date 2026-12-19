import type { Metadata } from "next";
import { openGraphFor } from "@/content/site";
import Link from "next/link";
import { AskButton } from "@/components/enquiry/AskButton";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { PaperFlow, RailSection } from "@/components/PaperFlow";
import { CarePlans } from "@/components/services/CarePlans";
import { IncludedIcon } from "@/components/services/IncludedIcon";
import { PackageChooser } from "@/components/services/PackageChooser";
import { freelanceJsonLd, jsonLdScript } from "@/lib/structured-data";
import { addOns, biggerBuilds, formatRand, includedInEveryBuild, process, terms } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "UM Freelance: website packages from R3,500, care plans from R500 a month, add-ons and custom backend builds for businesses across South Africa.",
  alternates: { canonical: "/services" },
  openGraph: openGraphFor("/services"),
};

// Where the price bars on Bigger builds top out
const SCALE = Math.max(...biggerBuilds.map((b) => b.price.to));

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(freelanceJsonLd())} />
      <PageHero
        title="Services"
        intro="UM Freelance is how I build for businesses. Websites for trades, professional services and growing businesses across South Africa, and the care that keeps them working after launch."
      >
        <div className="mt-3 flex flex-col gap-3 lg:flex-row">
          <a href="#fit" className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl bg-paper px-6 font-medium text-ink no-underline lg:rounded-full">
            Find my package
            <ArrowRight />
          </a>
          <a href="#care" className="inline-flex min-h-12 items-center rounded-xl border border-ink-line px-6 font-medium text-paper no-underline lg:rounded-full">
            See care plans
          </a>
        </div>
      </PageHero>

      <PaperFlow>
        <RailSection id="packages" title="Website packages" lede="Clear tiers with once-off prices. Every package includes your first month of care.">
          <PackageChooser />
        </RailSection>

        <RailSection id="included" title="In every build" lede="Whatever the package, these come standard.">
          <ul className="mt-7 grid gap-4 lg:mt-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-9">
            {includedInEveryBuild.map((item) => (
              <li key={item.title} className="flex items-start gap-4 border-t border-sand pt-4 lg:border-0 lg:pt-0">
                <IncludedIcon name={item.icon} />
                <span className="flex flex-col gap-1">
                  <span className="text-base leading-snug font-semibold">{item.title}</span>
                  <span className="text-[0.9375rem] leading-snug text-slate">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </RailSection>

        <RailSection
          id="care"
          title="Care plans"
          lede="A website isn't finished at launch. A care plan keeps yours running, current and safe, so you don't have to think about it."
        >
          <CarePlans />
        </RailSection>

        <RailSection id="addons" title="Add-ons" lede="Extend any package. Every add-on is quoted upfront and needs a deposit before work starts.">
          <ul className="mt-5 grid border-t border-sand lg:mt-8 lg:grid-cols-2 lg:gap-x-16 lg:border-0">
            {addOns.map((a) => (
              <li key={a.name} className="flex flex-col gap-1.5 border-b border-sand py-4 lg:flex-row lg:items-baseline lg:justify-between lg:gap-5 lg:py-5">
                <span className="flex flex-col gap-1">
                  <span className="text-[1.0625rem] leading-snug font-semibold">{a.name}</span>
                  <span className="text-[0.9375rem] text-slate">{a.detail}</span>
                </span>
                <span className="flex-none font-display text-lg font-semibold tracking-[-0.01em] whitespace-nowrap lg:text-xl">{formatRand(a.price)}</span>
              </li>
            ))}
          </ul>
        </RailSection>

        <section id="builds" aria-labelledby="builds-title" className="relative scroll-mt-6 pb-22 pl-6 lg:pb-36 lg:pl-14">
          <span aria-hidden="true" className="absolute top-[13px] -left-1 size-[9px] rounded-full bg-clay lg:top-[18px]" />
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
            <div className="flex flex-col gap-4 lg:sticky lg:top-8">
              <h2 id="builds-title" className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] lg:text-5xl">
                Bigger builds
              </h2>
              <p className="text-base text-body lg:text-lg">
                Some businesses need a system, not just a site. I build the backend in Java, deploy it to live infrastructure and quote each project on its
                own, because a flat price wouldn&apos;t be honest.
              </p>
              <p className="text-[0.9375rem] text-slate">50% deposit upfront. Delivery and revisions are agreed in the quote. Maintenance is optional.</p>
              <div className="mt-2 flex flex-col items-stretch gap-1 lg:items-start">
                <AskButton
                  topic="A system for my business"
                  message="I'd like to talk about a system for my business."
                  className="inline-flex min-h-12 items-center justify-between gap-2.5 rounded-xl bg-ink px-6 font-medium text-paper no-underline hover:bg-ink-raised lg:rounded-full"
                >
                  Tell me what you need
                  <ArrowUpRight />
                </AskButton>
                <Link href="/work" className="inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:text-clay">
                  See how I built KwaBafundi
                  <ArrowRight />
                </Link>
              </div>
            </div>
            <div>
              <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_200px] gap-8 border-b border-ink pb-3 text-sm text-slate lg:grid">
                <span>Service</span>
                <span>Starting range, once-off</span>
              </div>
              <ul aria-label="Backend services and starting ranges" className="border-t border-ink lg:border-0">
                {biggerBuilds.map((b) => (
                  <li key={b.name} className="grid items-center gap-2.5 border-b border-sand py-4 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-8 lg:py-[18px]">
                    <span className="flex flex-col gap-1">
                      <span className="text-[1.0625rem] leading-snug font-semibold">{b.name}</span>
                      <span className="text-[0.9375rem] text-slate">{b.detail}</span>
                      {b.sheets && (
                        <a href="/business-clarity-demo" className="inline-flex min-h-9 items-center gap-1.5 self-start text-[0.9375rem] font-medium no-underline hover:text-clay">
                          See a sample dashboard
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </span>
                    <span className="flex flex-col gap-2">
                      <span className="font-display text-[1.0625rem] font-semibold whitespace-nowrap">{formatRand(b.price)}</span>
                      <span aria-hidden="true" className="relative h-1 max-w-60 rounded-sm bg-sand">
                        <span
                          className="absolute inset-y-0 rounded-sm bg-clay"
                          style={{ left: `${(b.price.from / SCALE) * 100}%`, width: `${((b.price.to - b.price.from) / SCALE) * 100}%` }}
                        />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <RailSection id="process" title="How it works" lede="Four steps, the same for every client, so you always know what happens next." last>
          <ol className="mt-8 grid lg:mt-12 lg:grid-cols-4 lg:gap-8">
            {process.map((step, i) => (
              <li key={step.title} className="relative flex flex-col gap-2.5 pb-7 pl-[52px] lg:border-t-2 lg:border-ink lg:pt-7 lg:pb-0 lg:pl-0">
                {i < process.length - 1 && <span aria-hidden="true" className="absolute top-[42px] bottom-1.5 left-[17px] w-0.5 bg-sand lg:hidden" />}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 grid size-9 place-items-center rounded-full bg-ink font-display text-base font-semibold text-paper lg:static lg:block lg:size-auto lg:bg-transparent lg:text-[2.75rem] lg:leading-none lg:tracking-[-0.03em] lg:text-clay"
                >
                  {i + 1}
                </span>
                <span className="font-display text-xl leading-tight font-semibold tracking-[-0.01em] lg:text-[1.375rem]">{step.title}</span>
                <span className="text-[0.9375rem] text-body lg:text-base">{step.detail}</span>
              </li>
            ))}
          </ol>
          <dl className="mt-3 grid lg:mt-12 lg:grid-cols-3 lg:gap-x-8">
            {terms.map((t) => (
              <div key={t.label} className="flex flex-col gap-1 border-t border-sand py-4">
                <dt className="text-[0.9375rem] text-slate">{t.label}</dt>
                <dd className="text-[1.0625rem]">{t.value}</dd>
              </div>
            ))}
          </dl>
        </RailSection>
      </PaperFlow>
    </>
  );
}
