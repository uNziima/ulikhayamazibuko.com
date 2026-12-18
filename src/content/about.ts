// The About page: the story chapters, the sticker drawer and quick facts.

export const aboutIntro =
  "I'm a software developer from KwaZulu-Natal. I work across the whole stack, from Java APIs and SQL databases to the screens people tap on. Right now most of my time goes into KwaBafundi, a platform I founded that helps students find accommodation near their campus.";

export const chapters = [
  {
    when: "2021 to 2023",
    title: "The admin desk",
    text: "Three years supporting a school principal, mostly remotely. I built the Excel trackers the school ran its registers and marks on. Somewhere in all those spreadsheets and admin workflows, I realised I’d rather build the systems people work with than keep feeding them by hand.",
  },
  {
    when: "2022 to 2023",
    title: "Financial Management",
    text: "Two years at Regent Business School, learning how businesses run on numbers. Two years in, I chose software instead.",
  },
  {
    when: "2025",
    title: "The switch",
    text: "I started a Diploma in Software Development at IIE Rosebank College, part-time and online, and I’ve kept a distinction average so far. The same year I earned the Oracle Cloud Infrastructure Foundations certification.",
  },
  {
    when: "2026",
    title: "First real systems",
    text: "Built the Java backend for Daily Loaf Delivery, programmed my freelance site, built the Rosebank International Cup prototype to WCAG 2.0 AA and started Fantasy Football ZA.",
  },
  {
    when: "December 2026",
    title: "KwaBafundi",
    text: "I founded KwaBafundi to help students find accommodation near their campus. A Next.js front end, a Java API built on Quarkus and Azure SQL, now taking its first landlord listings.",
  },
  {
    when: "2027",
    title: "What’s next",
    text: "Finishing the diploma in December, and looking for a software engineering team to grow with.",
  },
];

/** How many chapters sit on the dark part of the story before it turns to paper */
export const darkChapters = 2;

type Look = "clay" | "ink" | "outline" | "sand" | "clay-outline";

/** Stickers for "Things I use and love". tool names a mark in content/tools.ts. */
export const stickers: { label: string; tool?: string; look: Look }[] = [
  { label: "Java", tool: "Java", look: "clay" },
  { label: "TypeScript", tool: "TypeScript", look: "outline" },
  { label: "Orlando Pirates", look: "ink" },
  { label: "React", tool: "React", look: "sand" },
  { label: "Next.js", tool: "Next.js", look: "outline" },
  { label: "Man City", look: "clay-outline" },
  { label: "Quarkus", tool: "Quarkus", look: "clay" },
  { label: "FPL manager", look: "sand" },
  { label: "Git", tool: "Git", look: "ink" },
  { label: "Football Manager since FM22", look: "outline" },
  { label: "Docker", tool: "Docker", look: "clay-outline" },
  { label: "isiZulu + English", look: "clay" },
  { label: "Cloudflare", tool: "Cloudflare", look: "sand" },
  { label: "Founder of KwaBafundi", look: "ink" },
  { label: "Oracle Cloud certified", look: "outline" },
  { label: "GitHub", tool: "GitHub", look: "clay-outline" },
  { label: "KZN", look: "clay" },
  { label: "Tailwind CSS", tool: "Tailwind CSS", look: "sand" },
];

export const quickFacts = [
  { label: "Based in", value: "KwaZulu-Natal and Gauteng" },
  { label: "Open to", value: "Software engineering roles, on-site or remote" },
  { label: "Available", value: "Immediately" },
  { label: "Languages", value: "English, isiZulu, Afrikaans (basic)" },
];
