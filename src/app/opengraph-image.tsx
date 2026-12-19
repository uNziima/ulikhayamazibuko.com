import { ogContentType, ogSize, renderOg } from "@/og/render";

export const dynamic = "force-static";
export const alt = "Ulikhaya Mazibuko, software developer and founder";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    title: "Ulikhaya Mazibuko",
    line: "Software developer and founder in KwaZulu-Natal. Building KwaBafundi and UM Freelance.",
    portrait: true,
  });
}
