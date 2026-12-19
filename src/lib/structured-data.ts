import { packages } from "@/content/services";
import { site, socials } from "@/content/site";

// Structured data (schema.org JSON-LD) so search engines connect this site,
// its owner and his profiles into one identity, and understand UM Freelance.

export const personId = `${site.url}/#person`;

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/ulikhaya.webp`,
    jobTitle: "Software Developer",
    description: "Software developer and founder in KwaZulu-Natal, South Africa. Founder of KwaBafundi and UM Freelance.",
    address: { "@type": "PostalAddress", addressRegion: "KwaZulu-Natal", addressCountry: "ZA" },
    knowsLanguage: ["en", "zu"],
    knowsAbout: ["Java", "Quarkus", "TypeScript", "Next.js", "React", "SQL", "Web accessibility", "Oracle Cloud Infrastructure"],
    founder: [
      { "@type": "Organization", name: "KwaBafundi", url: "https://kwabafundi.ulikhayamazibuko.com" },
      { "@type": "Organization", name: "UM Freelance", url: `${site.url}/services` },
    ],
    sameAs: socials.map((s) => s.href),
  };
}

export function freelanceJsonLd() {
  const prices = packages.map((p) => p.price);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/services#um-freelance`,
    name: "UM Freelance",
    url: `${site.url}/services`,
    description: "Websites, care plans and backend builds for trades, professional services and growing businesses across South Africa.",
    founder: { "@id": personId },
    areaServed: { "@type": "Country", name: "South Africa" },
    priceRange: `R${Math.min(...prices).toLocaleString("en-US")} to R${Math.max(...prices).toLocaleString("en-US")}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website packages",
      itemListElement: packages.map((p) => ({
        "@type": "Offer",
        name: `${p.name} website`,
        description: p.blurb,
        price: p.price,
        priceCurrency: "ZAR",
      })),
    },
  };
}

/** Renders JSON-LD safely: "<" is escaped so the data can't close the script tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
