import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { fieldErrors, submissionSchema } from "@/lib/forms";

/**
 * Receives validated form submissions and forwards them to FORM_WEBHOOK_URL.
 * Stores nothing and logs no personal data. Rate-limited per IP (best effort, per instance).
 */
const hits = new Map<string, { n: number; t: number }>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ message: "Too many attempts. Please try again later." }, { status: 429 });

  const type = req.headers.get("content-type") || "";
  if (!type.includes("application/json")) return NextResponse.json({ message: "Unsupported request." }, { status: 415 });

  let data: unknown;
  try {
    const text = await req.text();
    if (text.length > 10_000) return NextResponse.json({ message: "Message too long." }, { status: 413 });
    data = JSON.parse(text);
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(data);
  if (!parsed.success) return NextResponse.json({ message: "Please check the highlighted fields.", errors: fieldErrors(parsed) }, { status: 422 });
  // Honeypot filled: pretend success so bots learn nothing.
  if (parsed.data.website) return NextResponse.json({ message: "Thank you." });

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return NextResponse.json({ message: "Sign-ups are not switched on yet. Nothing was stored. Please try again soon." }, { status: 503 });

  const { website: _hp, ...clean } = parsed.data;
  void _hp;
  const body = JSON.stringify({ ...clean, receivedAt: new Date().toISOString(), source: "square-app" });
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.FORM_WEBHOOK_SECRET) headers["X-Square-Signature"] = createHmac("sha256", process.env.FORM_WEBHOOK_SECRET).update(body).digest("hex");

  try {
    const r = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return NextResponse.json({ message: "We could not save that just now. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({
    message: parsed.data.kind === "updates" ? "Thank you. You'll hear from us when there is real progress to report." : "Thank you. We'll reply by email.",
  });
}
