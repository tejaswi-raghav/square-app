# वि/V by square: brand system

**Philosophy.** Freedom from dependence, not another form of dependence. *The goal is to need nothing.*

## Assets

| Asset | Where | Status |
| --- | --- | --- |
| Wordmark वि/V by square. | `src/components/brand/Wordmark.tsx` (Noto Sans Devanagari + Geist) | Live type; outline for print |
| Eye emblem: signature, mono, solid red | `public/brand/eyes-*.webp`, `brush-red.webp` | Cut from the supplied photograph. **Confirm commercial rights and a model release.** |
| Micro mark (dark, light, red) | `public/brand/micro-*.svg`, `src/app/icon.svg` | Done |
| Six environments | `src/components/three/Worlds.tsx` (real-time terrain) | Done in 3D; photography not produced |
| Six device finishes | `Kit.tsx` + `editions` in `src/design/tokens.ts` | Done |
| Packaging | Front-of-box concept in `EditionStudio.tsx` | Dielines and 3D box to do |
| Lion campaign artwork | — | **Missing**: needs original or licensed imagery |
| Vira photography and reference sheet | — | **Missing**: needs a cast model with a release, or original illustration |
| GLB/glTF | — | Device is modelled in code; export when the design is fixed |
| Social templates | — | After photography |

## Colour

Six cigar-wrapper editions (CL, CC, CO, CM, MA, OS) set the environment, the device finish and the packaging. Signature red `#C60000` stays constant and is reserved for the emblem, narrative interruptions and the device's single status square. Carbon `#141414` and white `#F2F2F0` carry the cinematic chapters. Editions are colours and landscapes only. **They are not flavours.**

## Vira

An adult trying to take back control of a habit: grounded, restless, aware. Shown in monochrome portraits with natural texture, utilitarian clothing and direct eyes, with the red brushstroke across them. Never a superhero, a celebrity or an aspirational smoker. Never shown using tobacco, vapes or the device recreationally. The lion stands for determination, and appears only in campaign imagery, never on the device or the interface.

## Claims we never make

These come from the mockup and are deliberately excluded from the site:

- "safe, controlled dose", "regulated dosage", "micro-dosing per puff"
- "safer formula" or "safer composition"
- flavours such as Vanilla Leaf
- a heating system
- "clinically grounded"
- "the last vape that ends it"

None of them is supported by evidence. `tests/content.test.ts` blocks the build if any of them appears.
