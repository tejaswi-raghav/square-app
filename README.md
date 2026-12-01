# square-app

Website for **वि/V by square**, a research-stage concept for a square, nicotine-free inhaler that would carry a quit medicine instead of nicotine. Brand system: [`docs/brand-vi.md`](docs/brand-vi.md).

The website for **square**: a quit kit, at research and design stage, that starts at the dentist's chair for people who use smokeless tobacco.

> **Status.** Nothing on this site is a product, medicine or treatment. The kit is a labelled industrial design concept. No product is approved, manufactured or for sale, and the site never takes orders. A separate private research repository holds the evidence review and models; nothing confidential is published here.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · React Three Fiber + Drei (three.js) · GSAP ScrollTrigger · Framer Motion · Zod · Geist · Vitest · ESLint.

## Run it

```sh
npm ci
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run check` | lint, typecheck, tests and production build: run before every push |
| `npm run build` / `npm start` | production build and server |
| `npm run build:static` | static export to `out/` with forms switched off, for previews without a server |

## Environment

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical URL, sitemap, Open Graph |
| `FORM_WEBHOOK_URL` | where validated form submissions are forwarded (server-side only). Unset: forms reply that sign-ups are not switched on, and nothing is stored |
| `FORM_WEBHOOK_SECRET` | optional HMAC-SHA256 signature sent as `X-Square-Signature` |

The app stores no personal data. `/api/contact` validates with the same Zod schema as the browser, rejects bots with a honeypot, rate-limits per IP, logs nothing and forwards the clean payload.

## Structure

```
src/
  app/                  pages: / product science the-habit story research faq contact, api/contact, OG image, sitemap
  components/
    three/              3D: Kit model, scenes, receptor, lighting studio, lazy Stage, SVG fallback drawing
    sections/           landing sections 01–08
    forms/              updates and contact forms
    ui/                 citation, evidence tag, tone director, reveal, magnetic
  content/
    site.ts             all public copy, kit spec, pipeline, milestones, FAQ: the single source of truth
    sources.ts          scientific source registry; every [n] citation on the site comes from here
  design/tokens.ts      colour, tone and motion tokens (mirrored in styles/tokens.css)
public/brand/           wordmark, mark and palette
tests/                  token contrast, content and claims guard, forms, kit geometry
```

## Scientific integrity, enforced in tests

`tests/content.test.ts` fails the build if:

- a citation points to a source that is not in the registry, or a registered source is never cited;
- copy claims a cure, approval, proof, guarantee or safety outside an explicit negation;
- any dosing or formulation quantity (mg, ml and so on) appears in the source.

Each claim carries an evidence label: established, early evidence, square hypothesis, or design concept. Copy about existing medicines is kept separate from copy about square.

## Design system

- **Colour.** Six cigar-wrapper shades (Claro → Oscuro) used flat and matte, plus functional colours for errors and success. `tests/tokens.test.ts` checks WCAG AA for every text pairing in use, keeps CSS and TypeScript tokens in sync, and fails on any hard-coded colour outside the set.
- **Tone narrative.** Each section declares `data-tone` (paper, claro, maduro, oscuro). `ToneDirector` moves the page colours as sections cross the viewport centre; without JavaScript each section paints its own background.
- **Square language.** Section marks, evidence tags, buttons, list bullets, the habit loop, the 5 × 5 page transition and the kit itself are all built from squares.
- **Type.** Geist Sans and Geist Mono, lowercase wordmark, oversized tight headlines.

## 3D

The kit and receptor are built in code from the same geometry spec (`components/three/kitSpec.ts`), with physically based matte materials, procedural paper grain and printed surfaces drawn on canvas at runtime. There are no downloaded models or HDR files, so nothing extra is fetched. Scenes are code-split and only mounted near the viewport (at most one or two WebGL contexts). Devices without WebGL, with Save-Data or very low memory get the isometric SVG drawing generated from the same spec. Reduced-motion users get static poses and no scroll choreography.

A Blender GLB is not included: the kit design is still a concept, and the code model keeps one source of truth for the 3D view, the drawing and the tests. Export one when the physical design is fixed.

## Deploying to Vercel

Either way works; use one, not both.

**Git integration (simplest).** In Vercel choose Add New → Project, import `tejaswi-raghav/square-app`, keep the detected Next.js settings, add the environment variables above, then deploy. Every push to `main` deploys to production and every pull request gets a preview. Then delete `.github/workflows/vercel.yml`.

**GitHub Actions.** Add repository secrets `VERCEL_TOKEN` (Vercel → Account Settings → Tokens), `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` (from `.vercel/project.json` after running `vercel link` locally). `.github/workflows/vercel.yml` then deploys `main` to production and pull requests to previews.

`.github/workflows/ci.yml` runs lint, typecheck, tests and a build on every pull request and push to `main`.

## Before launch

- Have a clinician or regulatory adviser review all health copy.
- Verify each source in the registry against the full text.
- Connect `FORM_WEBHOOK_URL` and publish a privacy notice that matches it.
- Replace the concept kit with real specifications only once they exist.
