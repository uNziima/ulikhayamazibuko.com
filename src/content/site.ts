import type { SocialIcon } from "./social-icons";

// Everything about how to reach Ulikhaya lives here, so the header sheet,
// footer and every page stay in step when a detail changes.

export const site = {
  name: "Ulikhaya Mazibuko",
  url: "https://ulikhayamazibuko.com",
  email: "ulikhayamazibuko@gmail.com",
  whatsappNumber: "27658374361",
  whatsappDisplay: "065 837 4361",
  timeZone: "Africa/Johannesburg",
  cvPath: "/files/Ulikhaya-Mazibuko-CV.pdf",
  cvDownloadName: "Ulikhaya-Mazibuko-CV.pdf",
} as const;

export const nav = [
  { label: "Ventures", href: "/#ventures" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
] as const;

export type Social = { label: string; handle: string; href: string; icon: SocialIcon };

export const socials: Social[] = [
  { label: "LinkedIn", handle: "Ulikhaya Mazibuko", href: "https://linkedin.com/in/ulikhaya-mazibuko-43623b261", icon: "linkedin" },
  { label: "GitHub", handle: "uNziima", href: "https://github.com/uNziima", icon: "github" },
  { label: "X", handle: "@UlikhayaM", href: "https://x.com/UlikhayaM", icon: "x" },
  { label: "TikTok", handle: "@_pharaoh012", href: "https://www.tiktok.com/@_pharaoh012", icon: "tiktok" },
];

/** Link-preview settings for a page. Each page needs the full set, because a
 *  page's openGraph replaces the site-wide one instead of adding to it. */
export function openGraphFor(path: string) {
  return { type: "website" as const, locale: "en_ZA", siteName: site.name, url: path };
}

/** A WhatsApp link that opens a chat with a message already typed. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The ways to reach Ulikhaya, in the order the contact sheet lists them. */
export const contacts = [
  { label: "WhatsApp", value: site.whatsappDisplay, href: whatsappLink() },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ...socials.map((s) => ({ label: s.label, value: s.handle, href: s.href })),
];
