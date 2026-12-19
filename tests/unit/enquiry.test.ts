import { describe, expect, it } from "vitest";
import { enquirySchema, fieldErrors, replyKind } from "@/lib/enquiry";

const valid = { name: "Thandeka Zulu", replyTo: "thandeka@example.co.za", message: "I'd like a site for my plumbing business.", topic: "General", page: "/services" };

describe("replyKind", () => {
  it("recognises email addresses", () => {
    expect(replyKind("a@b.co")).toBe("email");
    expect(replyKind("  name.surname@example.co.za ")).toBe("email");
  });
  it("recognises South African and international phone numbers", () => {
    expect(replyKind("071 234 5678")).toBe("phone");
    expect(replyKind("+27 71 234 5678")).toBe("phone");
    expect(replyKind("(071) 234-5678")).toBe("phone");
  });
  it("rejects anything else", () => {
    expect(replyKind("call me")).toBeNull();
    expect(replyKind("12345")).toBeNull();
    expect(replyKind("a@b")).toBeNull();
  });
});

describe("enquirySchema", () => {
  it("accepts a normal enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("explains every problem in plain words, one per field", () => {
    const r = enquirySchema.safeParse({ ...valid, name: "A", replyTo: "nope", message: "hi" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const errors = fieldErrors(r.error);
      expect(Object.keys(errors).sort()).toEqual(["message", "name", "replyTo"]);
      expect(errors.replyTo).toMatch(/email address or a phone number/);
    }
  });

  it("rejects a filled-in hidden field, which only bots fill", () => {
    const r = enquirySchema.safeParse({ ...valid, company: "Spam Inc" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].path[0]).toBe("company");
  });

  it("only accepts page paths from this site", () => {
    expect(enquirySchema.safeParse({ ...valid, page: "https://evil.example" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, page: "/work" }).success).toBe(true);
  });

  it("caps message length", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});
