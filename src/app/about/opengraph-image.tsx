import { ogContentType, ogSize, renderOg } from "@/og/render";

export const dynamic = "force-static";
export const alt = "About Ulikhaya Mazibuko";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "I like building things people actually use.",
    line: "From an admin desk and two years of finance to founding KwaBafundi.",
    portrait: true,
  });
}
