import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Share previews (the picture LinkedIn, WhatsApp and X show for a link).
// Drawn once at build time from the site's own fonts, monogram and portrait,
// so they cost nothing per visit. Pages set `dynamic = "force-static"`.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const dir = join(process.cwd(), "src/og");
const file = (name: string) => readFile(join(dir, name));
const dataUri = async (path: string, type: string) => `data:${type};base64,${(await readFile(path)).toString("base64")}`;

export async function renderOg({ title, line, portrait = false }: { title: string; line: string; portrait?: boolean }) {
  const [bricolage, inter, mark, photo] = await Promise.all([
    file("bricolage-600.woff"),
    file("inter-400.woff"),
    dataUri(join(process.cwd(), "public/images/um-mark.png"), "image/png"),
    portrait ? dataUri(join(dir, "portrait.jpg"), "image/jpeg") : Promise.resolve(null),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#16161F", color: "#F6F3EC", fontFamily: "Inter", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: photo ? 760 : "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} width={66} height={48} alt="" />
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontFamily: "Bricolage", fontSize: photo ? 76 : 96, lineHeight: 1.02, letterSpacing: "-0.035em" }}>{title}</div>
            <div style={{ fontSize: 30, lineHeight: 1.35, color: "#C9C6D1", maxWidth: 900 }}>{line}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#A9A6B3" }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#E0703F" }} />
            ulikhayamazibuko.com
          </div>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={440} height={556} alt="" style={{ position: "absolute", right: 20, bottom: 0 }} />
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: bricolage, weight: 600, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
      ],
    },
  );
}
