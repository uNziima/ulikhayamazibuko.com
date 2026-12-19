import { z } from "zod";

// The rules for the message form, shared by the browser (instant feedback)
// and the server (the check that actually counts).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Works out whether a reply detail is an email address or a phone number. */
export function replyKind(value: string): "email" | "phone" | null {
  const v = value.trim();
  if (EMAIL.test(v)) return "email";
  const digits = v.replace(/[\s()-]/g, "");
  if (/^\+?\d{9,15}$/.test(digits)) return "phone";
  return null;
}

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please add your name.").max(80, "Please keep your name under 80 characters."),
  replyTo: z
    .string()
    .trim()
    .max(120, "That looks too long for an email or number.")
    .refine((v) => replyKind(v) !== null, "Add an email address or a phone number I can reply to."),
  message: z.string().trim().min(10, "Tell me a little more, at least a sentence.").max(2000, "Please keep it under 2,000 characters."),
  topic: z.string().trim().min(1).max(60),
  page: z.string().trim().max(80).regex(/^\/[\w\-/#]*$/, "Invalid page"),
  /** Hidden from people. Bots fill it in, people don't. */
  company: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().max(2048).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type FieldErrors = Partial<Record<"name" | "replyTo" | "message", string>>;

/** Turns a failed parse into one message per form field. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "replyTo" || key === "message") && !out[key]) out[key] = issue.message;
  }
  return out;
}
