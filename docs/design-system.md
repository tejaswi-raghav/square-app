# वि · V by square. Design system

> Flagship overhaul, December 2026: the landing page is one narrative in seven chapters. Problem → understanding → hypothesis → product → validation. See `docs/audit.md` and `docs/performance-accessibility.md`.

The product is the protagonist, the landscape is the atmosphere, the exploded view is the spectacle, and the science is the foundation. The eyes appear only in the browser tab.

## Identity
- **Wordmark:** वि (Noto Serif Devanagari 600, with a hand-set 12° oblique because the face has no italic). *V by square.* (Bodoni Moda) is the supporting line.
- **Device front:** the supplied woodcut rider (`public/art/woodcut-rider.webp`) and वि, etched into the brushed metal. They are generated as colour, bump and roughness maps (`three/textures.ts › etching`). The grooves reveal Maduro on CL, Oscuro on CM and bright Claro on OS. There is no other front-facing text.
- **Favicon:** the eyes in the red brushstroke, cut from the supplied image with the white canvas removed. Files: `src/app/favicon.ico` (16/32/48), `icon.png`, `apple-icon.png`, `public/icons/icon-{192,512}.png` and `manifest.ts`. The eyes are not used anywhere else. 

## Type
| role | face |
|---|---|
| cinematic headlines | Bodoni Moda |
| technical labels | Barlow Condensed |
| body | Geist |
| wordmark | Noto Serif Devanagari, oblique |

## Colour
The cigar-wrapper palette:
- Claro `#D9C3A5`
- Colorado Claro `#B58A50`
- Colorado `#8B5E3C`
- Colorado Maduro `#794336`
- Maduro `#432C23`
- Oscuro `#191513`
- Warm canvas `#F4EDE3`

The UI stays cream and almost-black brown, and the active edition supplies the environment. Red appears only in the favicon and in functional warnings. Tokens live in `src/design/tokens.ts`; tests enforce WCAG AA contrast and forbid colours outside the tokens.

## Editions
There are three: CL Claro, CM Colorado Maduro and OS Oscuro. They share one base geometry in three material configurations, each with its own environment: sandstone mesas, a red canyon and a volcanic field. **Our research establishes no flavours for this concept**, so the editions differ only in colour, material and landscape, and they imply no difference in effect.

## 3D
- **Geometry:** `src/three/geometry.ts` and `src/three/device.ts`, written in plain three.js and shared by the site, the tests and the exporter.
  - Machined, chamfered extrusions.
  - Exploded layout after the concept mockup: the housing at the bottom, panels peeling away, internals, collar and mouthpiece rising in a column, with a right-hand annotation column and line icons.
  - A lofted superellipse mouthpiece and collar.
  - A screwed rear plate and a side control.
- **Internals:** the chassis and the power volume are structural placeholders. **Research modules A (formulation), B (delivery) and C (dose control) are hatched reserved volumes, not designs.** No aerosol, heating or dosing mechanism is modelled. Varenicline's established use as a tablet does not establish a safe inhaled route.
- **Assets:**
  - `public/models/vi-{CL,CM,OS}.glb`: the device and packaging, with separate named meshes and PBR materials.
  - `public/renders/{code}-{front,rear,three-quarter}.webp`.
- **Regenerating assets:** run `npx next dev -p 3100`, then `python3 scripts/assets.py`.

## Rear plate
The plate shows:
- *V by square.*
- the edition
- the research candidate (varenicline)
- ingredients: not established
- the intended purpose
- status: investigational, not approved
- **not for human use**
- safety information
- a dashed box reserved for prescribed-use information
- placeholders for batch and manufacturer

It shows no dose, quantity or approval identifier.

## Environments
Each edition has a photographic plate graded from the supplied landscape (`public/env/{CL,CM,OS}.webp`): pale sandstone daylight, rust canyon, charcoal monochrome. The plate sits behind a transparent WebGL canvas. The device's key light, sky fill and reflections follow the plate's sun, and all of them ease between editions.

## Unslop pass (December 2026)
- Labels and controls use sentence case at near-normal tracking. Uppercase stays only on edition codes and printed packaging.
- Two weights only: 400 and 500.
- Spacing sits on a 4px grid.
- Headings have no trailing full stop, except the brand lines "Break the pattern." and "The goal is to need nothing."
- Emphasis is shown with colour, not italics.
- Grain is static and appears only on the photographic plates. The drifting plates and the animated full-page grain are gone.
- One easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`, with 160 ms for feedback.

## Layout and motion
- Headlines name the chapters. There are no eyebrow labels, pills or card grids on the landing page.
- Controls are quiet condensed-caps text buttons.
- Evidence uses a typographic ledger: a filled square for established, half-filled for hypothesis, dashed for unknown.
- Motion is scroll-scrubbed (GSAP ScrollTrigger) for the cycle and the exploded view, eased camera presets for inspection, and Framer Motion for the two-sides reveal. Each has a reduced-motion path.

## Supplied imagery
- The landscape and the woodcut are used. The exploded-shaver photograph and the Swiss poster were references only: one for the layout of the exploded view on a studio surface, one for the typographic hierarchy. They are not reproduced.
- The earlier reference bands (film still, gauge, plate, engine) were removed. They were low-resolution third-party images.
