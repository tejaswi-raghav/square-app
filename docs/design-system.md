# वि · V by square. Design system

The product is the protagonist, the landscape is the atmosphere, the exploded view is the spectacle, and the science is the foundation. The eyes appear only in the browser tab.

## Identity
- **Wordmark:** वि (Noto Serif Devanagari 600, with a hand-set 12° oblique because the face has no italic). *V by square.* (Bodoni Moda) is the supporting line.
- **Device front:** वि with the lone-rider figure from the supplied concept art (`public/art/front-figure.webp`), printed in a tint of each edition's finish.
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

## Supplied imagery
- None outstanding. Reference photography (Western still, brass gauge, locomotive plate, exploded engine) is used as chapter backdrops from `public/references/`; supplied at about 500 px wide, so higher-resolution originals would sharpen the bands.
