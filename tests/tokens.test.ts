import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { color, textPairs, wrapper } from "@/design/tokens";
import { contrast } from "@/lib/contrast";

describe("design tokens", () => {
  it.each(textPairs)("$use reaches WCAG AA", ({ fg, bg, min }) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
  });

  it("CSS variables match the TypeScript tokens", () => {
    const css = fs.readFileSync(path.join(__dirname, "../src/styles/tokens.css"), "utf8");
    for (const [name, hex] of Object.entries({ ...wrapper, ...color })) {
      const varName = "--" + name.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
      expect(css, varName).toMatch(new RegExp(`${varName}:\\s*${hex}`, "i"));
    }
  });

  it("no colour outside the token set is hard-coded in components", () => {
    const allowed = new Set(Object.values(color).map((h) => h.toLowerCase()));
    const dir = path.join(__dirname, "../src");
    const offenders: string[] = [];
    const walk = (d: string) => {
      for (const f of fs.readdirSync(d)) {
        const p = path.join(d, f);
        if (fs.statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx|css)$/.test(f) && !p.includes("tokens")) {
          for (const m of fs.readFileSync(p, "utf8").matchAll(/#[0-9a-f]{6}\b/gi))
            if (!allowed.has(m[0].toLowerCase())) offenders.push(`${path.relative(dir, p)} ${m[0]}`);
        }
      }
    };
    walk(dir);
    expect(offenders).toEqual([]);
  });
});
