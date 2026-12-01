import { describe, expect, it } from "vitest";
import { contactSchema, fieldErrors, submissionSchema, updatesSchema } from "@/lib/forms";

describe("forms", () => {
  it("accepts a valid updates sign-up and normalises email", () => {
    const r = updatesSchema.safeParse({ kind: "updates", email: "  Me@Example.com ", role: "Researcher", consent: true });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("me@example.com");
  });

  it("rejects missing consent and bad email with readable messages", () => {
    const r = submissionSchema.safeParse({ kind: "updates", email: "nope", role: "Researcher", consent: false });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r);
      expect(e.email).toMatch(/valid email/);
      expect(e.consent).toBeTruthy();
    }
  });

  it("rejects a filled honeypot", () => {
    expect(updatesSchema.safeParse({ kind: "updates", email: "a@b.co", role: "Other", consent: true, website: "spam" }).success).toBe(false);
  });

  it("requires a real message on the contact form", () => {
    const r = contactSchema.safeParse({ kind: "contact", name: "A", email: "a@b.co", topic: "Press", message: "hi", consent: true });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r);
      expect(e.name).toBeTruthy();
      expect(e.message).toMatch(/20 characters/);
    }
  });
});
