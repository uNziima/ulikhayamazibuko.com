import { getCloudflareContext } from "@opennextjs/cloudflare";
import { enquirySchema, fieldErrors, replyKind } from "@/lib/enquiry";
import { verifyTurnstile } from "@/lib/turnstile";

// POST /api/enquiries: checks the message, checks the visitor is human,
// saves it to D1, then emails a notification in the background.

const json = (body: unknown, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Only accept JSON from this site's own pages. The Host header is the
  // address the visitor used (request.url can differ inside the Worker).
  const siteHost = request.headers.get("host") ?? new URL(request.url).host;
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== siteHost) return json({ error: "Not allowed." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Send JSON." }, 415);

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ error: "That message couldn't be read." }, 400);
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    // A filled-in honeypot means a bot. Pretend it worked so it doesn't retry.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return json({ ok: true }, 201);
    return json({ error: "Please check the highlighted fields.", fields: fieldErrors(parsed.error) }, 400);
  }
  const e = parsed.data;

  const { env, ctx } = getCloudflareContext();
  const hostname = siteHost.replace(/:\d+$/, "");
  const local = hostname === "localhost" || hostname === "127.0.0.1";
  const human = (local && env.TURNSTILE_BYPASS === "true") || (await verifyTurnstile(e.turnstileToken, env.TURNSTILE_SECRET_KEY, request.headers.get("cf-connecting-ip")));
  if (!human) return json({ error: "The human check didn't pass. Please try again." }, 403);

  const id = crypto.randomUUID();
  const kind = replyKind(e.replyTo)!;
  try {
    await env.DB.prepare("INSERT INTO enquiries (id, name, reply_to, reply_kind, topic, message, page) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(id, e.name, e.replyTo, kind, e.topic, e.message, e.page)
      .run();
  } catch (err) {
    console.error("enquiry save failed", err);
    return json({ error: "Something went wrong saving your message. Please try WhatsApp instead." }, 500);
  }

  // The visitor doesn't wait for the email. If it fails, the enquiry is still saved.
  ctx.waitUntil(
    env.EMAIL.send({
      from: { email: env.ENQUIRY_FROM, name: "ulikhayamazibuko.com" },
      to: env.ENQUIRY_TO,
      ...(kind === "email" ? { replyTo: e.replyTo } : {}),
      subject: `New enquiry: ${e.topic}, from ${e.name}`,
      text: [
        `${e.name} sent a message from ${e.page}.`,
        "",
        `Topic: ${e.topic}`,
        `Reply to: ${e.replyTo}${kind === "phone" ? " (phone or WhatsApp)" : ""}`,
        "",
        e.message,
        "",
        `Reference: ${id}`,
      ].join("\n"),
    }).catch((err: unknown) => console.error("enquiry email failed", err)),
  );

  return json({ ok: true, id }, 201);
}
