import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// The four pages. The Business Clarity sample dashboard is left out on
// purpose: it's sample data, not a page to be found in search.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: "/", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/services", priority: 0.9 },
    { path: "/about", priority: 0.8 },
  ].map(({ path, priority }) => ({ url: `${site.url}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority }));
}
