import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { openGraphFor, site } from "@/content/site";
import { jsonLdScript, personJsonLd } from "@/lib/structured-data";
import "./globals.css";

// Fonts are served from this site, not Google, so the page never waits on
// another server and no visitor data leaves for a font request.
const bricolage = localFont({
  src: "../fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});
const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-500.woff2",
  variable: "--font-jetbrains",
  weight: "500",
  display: "swap",
  // Only a few small labels use it, so it loads when needed, not up front
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ulikhaya Mazibuko", template: "%s | Ulikhaya Mazibuko" },
  description:
    "Software developer and founder in KwaZulu-Natal. Building KwaBafundi and UM Freelance, and open to software engineering roles.",
  alternates: { canonical: "/" },
  openGraph: openGraphFor("/"),
  twitter: { card: "summary_large_image", creator: "@UlikhayaM" },
};

export const viewport: Viewport = {
  themeColor: "#16161f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={`${bricolage.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(personJsonLd())} />
        <a
          href="#main"
          className="absolute -top-20 left-4 z-50 rounded-full bg-ink px-5 py-3 font-medium text-paper no-underline focus:top-4"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </EnquiryProvider>
      </body>
    </html>
  );
}
