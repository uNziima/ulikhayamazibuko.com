import { ogContentType, ogSize, renderOg } from "@/og/render";

export const dynamic = "force-static";
export const alt = "UM Freelance services and prices";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "Services",
    line: "Websites from R3,500 and care plans from R500 a month, for businesses across South Africa.",
    portrait: false,
  });
}
