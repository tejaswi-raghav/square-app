# Visual audit: square-app (before the flagship overhaul)

Audited on 1 December 2026 against a local production build of `main` (identical to the deployment). Viewports: 1440×900, 1920×1080, 1024×1366 and 390×844, in headless Chromium with software WebGL (SwiftShader). Screenshots are in `docs/audit/before/` and metrics in `docs/audit/before/metrics.json`.

## Summary

The site has a coherent palette and real 3D, but it reads as a research document wearing a cinematic costume. The proposition is not clear in 30 seconds. The landing page is very long: 24,340 px at 1440, 27,265 px at 1920 and 31,740 px at 1024. The exploded view's 1,000 vh pin dominates it.

## Findings

| Area | Weakness | Where | Change |
|---|---|---|---|
| Narrative | The page opens on the product, then jumps to editions. The problem (dependence) only appears in chapter 4. A visitor learns *what* before *why*. | `app/page.tsx` | Restructure into Problem → Understanding → Hypothesis → Product → Validation, in seven chapters. |
| Hero | The device spins continuously and spends half its time showing its side or rear plate, so the front reads as a bottle in some frames. The status line is tiny, in the corner. | `western/Intro.tsx`, `Kit`/`Device` spin | Controlled arc that keeps the front legible. Headline "Break the pattern." Status as a full sentence at the base of the frame. |
| Environments | The low-poly procedural terrain looks artificial: flat-shaded faceted mesas, heavy fog. | `three/Landscape.tsx` | Replace with graded photographic plates, one per edition, behind a transparent canvas. |
| Section labels | Every chapter carries an eyebrow ("01 · THE INTRODUCTION", "03 · INSIDE वि", "PACKAGING CONCEPTS") on top of its headline. | `.kicker` everywhere | Remove. The headline names the chapter. |
| Pills and tags | Evidence tags and status pills repeat through the research, product and companion pages. | `ui/Tag`, `.tag`, `.partlist__s` | Keep evidence marks only where they carry meaning, as a typographic ledger (filled, half and dashed squares), not pills. |
| Card grids | Packaging cards, hurdle grids and a three-column "open questions" grid read like a template. | `western/Research.tsx`, `.packs` on home | Move packaging to the product page. Replace grids with a ledger and an interactive roadmap. |
| Imagery | The reference bands were third-party photographs, about 600 px wide, upscaled to full bleed, so they were soft. One showed another company's product. | `western/Band.tsx` | Remove. Use the supplied landscape, graded per edition, and the supplied woodcut. |
| Device front | The artwork was a flat tinted print on top of the panel, so it read as a sticker. | `three/device.ts` artwork | Etch it: the woodcut and वि become colour, bump and roughness maps on the same brushed metal. |
| Rear plate | Batch and manufacturer placeholders implied manufacturing that does not exist. | `content/device.ts` | Remove them. Keep status, candidate, ingredients (not established), purpose, safety and reserved prescribing space. |
| Exploded view | Strong, but no way to pause it, inspect it or return to the assembled view. Labels sit at 0.78 rem. The pin is long enough to feel like scroll hijacking. | `western/Inside.tsx` | Eight-stage choreography over 780 vh. Pause-and-inspect mode with orbit, part focus and assemble/explode. AO and vignette post-processing. Larger labels. |
| Problem visualisation | A static square diagram with tiny labels next to a six-item list. | `western/Purpose.tsx` | Scroll-driven loop: a marker laps a square path, each lap drawn heavier. Each station is tagged biology or learning. Three cited facts. |
| Science | Dense paragraphs and a large comparison table on dark. | `western/Research.tsx` | An interactive mechanism (four receptor states), with detail on demand. A three-column established / hypothesis / unknown ledger. Citations open in a drawer, so readers stay in the narrative. |
| Navigation | Five items plus a "research updates" button. The companion app sits in the top level. | `content/site.ts`, `SiteHeader` | Product, Science, Research, About. Companion, habit, FAQ, contact and design system move to the footer. |
| Product page | A generic page-hero template followed by the same configurator as the home page. | `app/product/page.tsx` | Full-viewport configurator, a front/back study, a spec ledger, the drawing and packaging. |
| Accessibility | Annotations were `aria-hidden` with no readable equivalent next to the 3D. Citations navigated away from the page. | Inside, Cite | Collapsible parts list under the exploded view. Citation drawer with focus return. Reduced-motion path for every pinned chapter. |
| Performance | Up to four WebGL canvases on the home page (they mount near the viewport). In software rendering the rAF rate was 2 to 5 fps. That figure is a limit of the test machine, not a measurement of real devices. | `Stage`, scenes | Fewer canvases, a capped device pixel ratio, post-processing switched off on small or low-memory devices, and transparent stills as posters. |

## What was already right

- Every factual claim is cited and test-guarded.
- The colour tokens pass WCAG AA in tests.
- Reduced motion is respected.
- There are no console errors and no horizontal overflow at any viewport.
