// UM Freelance prices and what each one includes. This is the only place
// prices live: the Services page, the package helper and enquiry messages all
// read from here, so a price changes once and is right everywhere.

export type Package = {
  id: "landing" | "professional" | "business";
  name: string;
  price: number;
  blurb: string;
  features: string[];
};

export const packages: Package[] = [
  {
    id: "landing",
    name: "Landing Page",
    price: 3500,
    blurb: "One focused page that gets people to call, book or message you.",
    features: [
      "5 to 7 sections on one page",
      "Your logo and brand colours",
      "Contact form and WhatsApp button",
      "Basic SEO setup",
      "2 revision rounds",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 6500,
    blurb: "A full site with room for your services, work and reviews.",
    features: [
      "6 to 8 pages: Home, About, Services, Gallery and Testimonials",
      "Custom styling matched to your brand",
      "Enhanced SEO with schema markup",
      "Contact form, WhatsApp and click-to-call",
      "3 revision rounds",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 10500,
    blurb: "For a business that wants its site to bring in work.",
    features: [
      "9 to 12 pages, including Team and Portfolio",
      "Advanced local SEO and Google Analytics",
      "Appointment or quote request system",
      "Monthly analytics report",
      "4 revision rounds",
    ],
  },
];

export const includedInEveryBuild = [
  { icon: "device", title: "Mobile and desktop layouts", detail: "Tested across screen sizes before handover" },
  { icon: "chat", title: "WhatsApp click-to-chat", detail: "One tap for customers to reach you" },
  { icon: "search", title: "Basic on-page SEO", detail: "Titles, descriptions and a sitemap" },
  { icon: "browser", title: "Cross-browser testing", detail: "Chrome, Firefox, Safari and Edge" },
  { icon: "image", title: "Image optimisation", detail: "Your photos resized and compressed" },
  { icon: "globe", title: "Domain free for year one", detail: "Registered in your name, renewal invoiced 30 days before it expires" },
  { icon: "server", title: "Hosting free for month one", detail: "Then R150 to R250 a month, managed by me" },
  { icon: "link", title: "Social links and favicon", detail: "Connected and showing correctly at launch" },
] as const;

export type CarePlan = {
  name: string;
  price: number;
  minutes: number;
  replyHours: number;
  /** How many items of the track's cover list this plan includes, counted from the top */
  covers: number;
};

export type CareTrack = { id: "website" | "system"; label: string; planPrefix: string; plans: CarePlan[]; coverList: string[] };

export const careTracks: CareTrack[] = [
  {
    id: "website",
    label: "Website",
    planPrefix: "Website",
    plans: [
      { name: "Basic", price: 500, minutes: 30, replyHours: 48, covers: 2 },
      { name: "Standard", price: 1000, minutes: 120, replyHours: 24, covers: 4 },
      { name: "Priority", price: 2000, minutes: 240, replyHours: 12, covers: 6 },
    ],
    coverList: [
      "Content and image swaps",
      "Uptime checks",
      "Backup verification",
      "Form and link testing",
      "Minor design tweaks",
      "Quarterly performance check",
    ],
  },
  {
    id: "system",
    label: "Backend and systems",
    planPrefix: "System",
    plans: [
      { name: "Standard", price: 1500, minutes: 120, replyHours: 48, covers: 3 },
      { name: "Priority", price: 3000, minutes: 240, replyHours: 24, covers: 5 },
    ],
    coverList: ["Bug fixes", "Integration monitoring", "Monthly health check", "Minor logic adjustments", "Proactive health checks"],
  },
];

export const careTerms =
  "Billed monthly in advance. Unused hours don't carry over. Cancel with 30 days' written notice. Hosting from month two is R150 to R250 a month.";

export type Price = number | { from: number; to: number };

export const addOns: { name: string; price: Price; detail: string }[] = [
  { name: "Additional page, template match", price: 900, detail: "Same design language as the rest of the site" },
  { name: "Additional page, custom design", price: 1500, detail: "A unique layout designed for that page" },
  { name: "Advanced form", price: { from: 800, to: 1500 }, detail: "Multi-step or conditional logic" },
  { name: "Simple booking widget", price: { from: 2500, to: 4000 }, detail: "Calendly-style booking, no payment processing" },
  { name: "Deeper SEO setup", price: { from: 1500, to: 3000 }, detail: "Schema markup, keyword targeting and structured metadata" },
  { name: "Analytics setup", price: 500, detail: "Google Analytics 4 with conversion tracking" },
  { name: "Advanced animation", price: { from: 1500, to: 4000 }, detail: "Custom scroll interactions and motion design" },
  { name: "Extra revision round", price: 800, detail: "One more round beyond what your package includes" },
];

export const biggerBuilds: { name: string; price: { from: number; to: number }; detail: string; sheets?: boolean }[] = [
  { name: "Google Sheets system", price: { from: 800, to: 3000 }, detail: "A Sheets setup built around your process, with Apps Script handling the repetitive parts", sheets: true },
  { name: "Spreadsheet automation", price: { from: 1800, to: 6000 }, detail: "One automated sync or report, up to a multi-sheet workflow with triggers", sheets: true },
  { name: "Cloud deployment setup", price: { from: 1500, to: 3000 }, detail: "Server setup, deployment pipeline and environments. Usage costs pass through to you" },
  { name: "Notification system", price: { from: 2000, to: 7000 }, detail: "One channel, up to several with conditional routing" },
  { name: "Database development", price: { from: 3000, to: 11000 }, detail: "Schema design, up to a full build with validation and access rules" },
  { name: "Payment integration", price: { from: 3500, to: 10000 }, detail: "One gateway and product, up to several products and recurring billing" },
  { name: "Third-party API integration", price: { from: 4000, to: 13000 }, detail: "One well-documented endpoint, up to several with auth and error handling" },
  { name: "Dashboard or admin panel", price: { from: 4500, to: 14000 }, detail: "A read-only view, up to full editing with filters and exports" },
  { name: "WhatsApp order or enquiry capture", price: { from: 5000, to: 9500 }, detail: "One inbound flow, up to multi-step flows with validation and status tracking" },
  { name: "AI API integration", price: { from: 6500, to: 18000 }, detail: "One prompt-based feature, up to a multi-step AI workflow" },
];

export const process = [
  { title: "We talk", detail: "A short call about your business and what the site needs to do." },
  { title: "You get a quote", detail: "Scope, price and timeline in writing. A 50% deposit books your slot." },
  { title: "I build, you review", detail: "You see a working version and we go through your revision rounds." },
  { title: "We launch", detail: "You pay the final 50% and I hand over the site, your logins and a short care guide." },
];

export const terms = [
  { label: "Payment", value: "50% before development, 50% before handover" },
  { label: "Delivery", value: "7 to 15 business days once I have your content" },
  { label: "Revisions", value: "2 to 4 rounds, depending on your package" },
];

/** R10500 becomes "R10,500"; a range becomes "R800 to R1,500". */
export function formatRand(price: Price): string {
  const one = (n: number) => `R${n.toLocaleString("en-US")}`;
  return typeof price === "number" ? one(price) : `${one(price.from)} to ${one(price.to)}`;
}
