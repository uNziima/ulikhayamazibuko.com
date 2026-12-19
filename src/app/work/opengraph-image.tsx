import { ogContentType, ogSize, renderOg } from "@/og/render";

export const dynamic = "force-static";
export const alt = "Work by Ulikhaya Mazibuko";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "Work",
    line: "KwaBafundi, Fantasy Football ZA and Rosebank International Cup: the problem, what I built and why.",
    portrait: false,
  });
}
