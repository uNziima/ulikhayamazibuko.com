// Ventures and projects. Home shows the short versions, Work shows the full
// case studies, and both read from here.

export type Status = "Live" | "Building" | "Prototype";

export type Venture = {
  id: string;
  name: string;
  status: Status;
  line: string;
  href: string;
  /** Address shown under the card */
  url: string;
  image?: { src: string; alt: string };
};

export const ventures: Venture[] = [
  {
    id: "kwabafundi",
    name: "KwaBafundi",
    status: "Live",
    line: "Student rooms in Newcastle and Madadeni, with NSFAS-accredited places marked.",
    href: "https://kwabafundi.ulikhayamazibuko.com",
    url: "kwabafundi.ulikhayamazibuko.com",
    image: { src: "/images/kwabafundi.webp", alt: "KwaBafundi's home page, showing rooms near Majuba with NSFAS badges" },
  },
  {
    id: "um-freelance",
    name: "UM Freelance",
    status: "Live",
    line: "Websites and care plans for trades and growing businesses across South Africa.",
    href: "/services",
    url: "ulikhayamazibuko.com/services",
  },
];

export type Project = {
  id: string;
  name: string;
  status: Status;
  /** One line for the Home list */
  line: string;
  meta: string;
  tools: string[];
  link: { href: string; label: string };
  visual: { kind: "image"; src: string; alt: string } | { kind: "ffza-diagram" };
  problem: string;
  built: string[];
  decisions: { title: string; detail: string }[];
};

export const projects: Project[] = [
  {
    id: "kwabafundi",
    name: "KwaBafundi",
    status: "Live",
    line: "Student room listings for Newcastle and Madadeni, with a map, single and sharing rooms, and verified NSFAS badges.",
    meta: "Founder and Developer · December 2026 to present",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Java", "Quarkus", "Azure SQL", "Cloudflare"],
    link: { href: "https://kwabafundi.ulikhayamazibuko.com", label: "See it live" },
    visual: { kind: "image", src: "/images/kwabafundi.webp", alt: "KwaBafundi's home page with filters and three room listings" },
    problem:
      "Students near Majuba TVET College find rooms through word of mouth and WhatsApp forwards. Nobody can see what’s available, how far it is from campus, or whether NSFAS covers it.",
    built: [
      "A listings site where students filter by girls, boys or mixed, single or sharing, campus and price, and switch between a list and a map.",
      "Walking times from every room to every campus, worked out from the map pins.",
      "Landlord accounts with email and phone verification, a dashboard to manage listings and photos, and paid listing plans with renewal reminders.",
      "Viewing bookings with time slots, plus email and SMS reminders.",
      "Online payments through iKhokha, with webhooks verified before a listing goes live.",
      "An admin area for landlords, listings, payments, visits and reports, with an audit log.",
    ],
    decisions: [
      {
        title: "Walking times are honest.",
        detail:
          "Straight-line distance times 1.3, because roads aren’t straight, at a normal walking pace. Anything over an hour is hidden, so a Newcastle room never shows a 190-minute walk to a Madadeni campus.",
      },
      {
        title: "The database has a history.",
        detail: "Every schema change is a numbered SQL script, more than 30 so far, so the database can be rebuilt step by step.",
      },
      {
        title: "NSFAS badges are checked, not claimed.",
        detail: "I view the accreditation letter myself and store only the reference number.",
      },
    ],
  },
  {
    id: "fantasy-football-za",
    name: "Fantasy Football ZA",
    status: "Building",
    line: "Fantasy football for the PSL. A Java 21 scoring engine kept pure by the build, with a page-weight budget for South African data costs.",
    meta: "2026",
    tools: ["Java", "Maven", "Javalin"],
    link: { href: "https://github.com/uNziima/fantasy-football-za-showcase", label: "Showcase on GitHub" },
    visual: { kind: "ffza-diagram" },
    problem:
      "Fantasy football is huge in South Africa, but nearly all of it is built around the English Premier League. This one is for the PSL, local fans and local data costs.",
    built: [
      "The build, module boundaries, configuration and health endpoint.",
      "Requirements, architecture and a data model, written before any code.",
    ],
    decisions: [
      {
        title: "The scoring engine can’t touch the database.",
        detail: "It sits in its own module with no dependencies, so importing database code into it breaks the build.",
      },
      { title: "Pages have a weight budget.", detail: "The build fails if a page gets too heavy, because mobile data is expensive here." },
      { title: "Secrets never leave the config file.", detail: "They aren’t logged, returned or shown in errors." },
    ],
  },
  {
    id: "rosebank-international-cup",
    name: "Rosebank International Cup",
    status: "Prototype",
    line: "A student tournament site with five role-based views, built to WCAG 2.0 AA and checked against Nielsen's heuristics.",
    meta: "2026",
    tools: ["HTML", "CSS", "JavaScript"],
    link: { href: "https://github.com/uNziima/rosebank-international-cup", label: "Showcase on GitHub" },
    visual: { kind: "image", src: "/images/rosebank-cup.webp", alt: "The Rosebank International Cup knockout bracket" },
    problem: "Student tournaments run in WhatsApp groups. Fixtures scroll away, results get disputed and tournaments die halfway.",
    built: [
      "A site that takes eight students from an announced tournament to a confirmed champion.",
      "Fixture cards, results that both players must confirm, and disputes the organiser settles.",
      "An automatic draw and five role-based views.",
    ],
    decisions: [
      {
        title: "Errors are designed out.",
        detail:
          "Scores are set with plus and minus buttons, a level score can’t be submitted without a penalty winner, and a summary is shown before anything is sent.",
      },
      {
        title: "It works for everyone.",
        detail:
          "It meets 16 WCAG 2.0 AA criteria, can be used fully by keyboard, and shows every status with a label and icon, not colour alone.",
      },
    ],
  },
];
