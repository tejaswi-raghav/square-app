import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { sources, sourceById } from "@/content/sources";
import { faq, interventions } from "@/content/site";
import { device, rearPlate } from "@/content/device";

const src = path.join(__dirname, "../src");
const files: string[] = [];
(function walk(d: string) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(f)) files.push(p);
  }
})(src);
const all = files.map((f) => [f, fs.readFileSync(f, "utf8")] as const);

describe("source registry", () => {
  it("has unique ids and https links", () => {
    expect(new Set(sources.map((s) => s.id)).size).toBe(sources.length);
    for (const s of sources) expect(s.url).toMatch(/^https:\/\//);
  });

  it("every citation points to a registered source", () => {
    const missing: string[] = [];
    for (const [f, text] of all) {
      for (const m of text.matchAll(/(?:ids|cite)=\{?\[([^\]]*)\]/g)) {
        for (const id of m[1].matchAll(/"([^"]+)"/g)) if (!sourceById[id[1]]) missing.push(`${path.relative(src, f)}: ${id[1]}`);
      }
      for (const m of text.matchAll(/cite: \[([^\]]*)\]/g)) {
        for (const id of m[1].matchAll(/"([^"]+)"/g)) if (!sourceById[id[1]]) missing.push(`${path.relative(src, f)}: ${id[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("every source is cited somewhere", () => {
    const text = all.filter(([f]) => !f.endsWith("sources.ts")).map(([, t]) => t).join("\n");
    const unused = sources.filter((s) => !text.includes(`"${s.id}"`)).map((s) => s.id);
    expect(unused).toEqual([]);
  });
});

describe("claims guard", () => {
  // Phrases that would overstate what square is. Allowed only inside an explicit negation.
  const banned = [/\bcures?\b/i, /clinically (proven|tested)/i, /\bapproved\b/i, /\bguarantee/i, /\bsafe to (use|take)\b/i, /\bbuy now\b/i, /add to cart/i];
  const negation = /\b(no|not|never|nothing|isn't|is not|don't|without|cannot|unless|until)\b/i;
  // Describing other, existing treatments as approved is factual, not a claim about square.
  const aboutOthers = /approved (treatment|medicines?|quit medicines?)|already-approved/i;

  it("public copy never claims a cure, approval or proof", () => {
    const hits: string[] = [];
    for (const [f, text] of all) {
      if (f.includes(`${path.sep}tests${path.sep}`)) continue;
      text.split(/(?<=[.!?])\s+|\n/).forEach((sentence) => {
        for (const b of banned) if (b.test(sentence) && !negation.test(sentence) && !aboutOthers.test(sentence)) hits.push(`${path.relative(src, f)}: ${sentence.trim().slice(0, 120)}`);
      });
    }
    expect(hits).toEqual([]);
  });

  it("never uses the mockup's unsupported claims or flavour names", () => {
    const phrases = [/safe(,)? controlled dose/i, /regulated dos(e|age)/i, /micro-?dosing/i, /safer (formula|composition)/i, /vanilla leaf|caramel husk|cocoa drift|spiced wood|roasted bean|dark earth/i, /heating system/i, /clinically grounded/i, /last vape/i, /airflow (control|regulator)/i, /aerosol chamber/i, /medicated cartridge/i, /medical-grade/i, /preset dose/i, /per puff/i, /low-temperature vapou?r/i, /as prescribed in clinical study/i];
    const hits: string[] = [];
    for (const [f, text] of all) for (const re of phrases) if (re.test(text)) hits.push(`${path.relative(src, f)} ${re}`);
    expect(hits).toEqual([]);
  });

  it("states that the device is an investigational concept, not for human use", () => {
    expect(device.status).toMatch(/concept/i);
    expect(device.status).toMatch(/not for human use/i);
    const plate = rearPlate("CL", "Claro");
    expect(plate.warning).toMatch(/not for human use/i);
    expect(JSON.stringify(plate)).not.toMatch(/approved by (?!any)|CDSCO|ANDA|NDA|licen[cs]e no/i);
    for (const p of device.parts.filter((x) => x.kind === "research")) expect(p.status).toBe("Unresolved research");
    expect(faq.find((f) => /buy/i.test(f.q))?.a).toMatch(/^No\./);
  });

  it("labels every square intervention with an evidence strength", () => {
    for (const i of interventions) expect(["established", "emerging", "hypothesis", "concept"]).toContain(i.strength);
  });

  it("publishes no dosing or formulation quantities", () => {
    const dose = /\b\d+(\.\d+)?\s?(mg|mcg|µg|ml)\b/i;
    // Published trial regimens are allowed only in content/trials.ts, labelled as facts about studies.
    const hits = all.filter(([f, t]) => !f.endsWith(`content${path.sep}trials.ts`) && dose.test(t)).map(([f]) => path.relative(src, f));
    expect(hits).toEqual([]);
  });
});
