# Performance and accessibility report

Measured on 1 December 2026 against a local production build (`next build && next start`), in headless Chromium with **software WebGL (SwiftShader)**. This machine has no GPU, so frame rates here show only that the scenes run. They are not a prediction for real phones or laptops, and no Lighthouse score is claimed. Real-device frame rates still need measuring on a mid-range Android phone and a laptop.

## Measured

| | Before | After |
|---|---|---|
| Landing page height, 1440 px | 24,340 px | 18,839 px |
| Landing page height, 1920 px | 27,265 px | 21,713 px |
| Landing page height, 1024 px | 31,740 px | 25,439 px |
| Landing page height, 390 px | 26,816 px | 18,645 px |
| Horizontal overflow, all four viewports | 0 | 0 |
| Console errors, all viewports | 0 | 0 |
| WebGL canvases alive at once | up to 2 | 1 (scenes mount near the viewport and unmount when far away) |
| rAF rate with a 3D scene in view, SwiftShader, 1440 (hero / editions / exploded) | 2–5 fps | 2 / 1 / 2 fps |
| Same, 390 px | 5 fps | 3.7 / 2.7 / 7.7 fps |

Raw numbers are in `docs/audit/before/metrics.json` and `docs/audit/after/metrics.json`. The `raf_fps` there is sampled where the last screenshot was taken, often with no canvas mounted, so use the table above for 3D.

## What keeps rendering affordable

- **Code splitting.** three.js, the scenes and post-processing load only when a 3D stage nears the viewport (`components/three/lazy.tsx`, `Stage`).
- **One canvas at a time.** Each scene unmounts when it is far off-screen.
- **Device pixel ratio** is capped at 1.75.
- **Post-processing** (N8AO ambient occlusion, vignette and grain) runs only in the exploded view, and only on wide screens with more than 4 GB device memory. Elsewhere it is off.
- **Photographic landscapes** are three graded WebP plates (280 KB in total) behind a transparent canvas. They replace a 33,000-vertex terrain that was rebuilt every frame during edition changes.
- **Transparent device stills** (`public/renders`, 504 KB for nine) are shown until the first frame, and permanently where WebGL is unavailable or the visitor has Save-Data on.
- **GLB models** are downloads for designers and the site never loads them. They are meshopt-compressed with WebP textures, about 1 MB each (down from 4.7 MB), and still have 30 separate named meshes.

## Accessibility

- **Reduced motion.**
  - The cycle shows its full diagram statically.
  - The exploded view becomes a technical drawing and a parts list.
  - Plates stop drifting, and the grain stops moving.
- **Keyboard.** Every control is a native button, radio or select with a visible focus ring:
  - edition, view, assemble
  - pause, inspect, component
  - receptor states
  - roadmap steps
  - citations
- **Citations** open a dialog drawer. Focus moves into it, Escape closes it, and focus returns to the citation (tested). Without JavaScript, the citation is a normal link to the source registry.
- **Diagrams.**
  - The cycle SVG has a title and a description listing every station.
  - The receptor states announce a text summary.
  - The roadmap is a tab list with a live panel.
- **Exploded view.** The annotations are visual. The same information is in a native `<details>` parts list directly below.
- **Contrast.** Every text and background pair, including each edition's text on its plate colour, passes WCAG AA in `tests/tokens.test.ts`. Text over photographs sits on a graded shade of the plate colour.
- **Touch.** OrbitControls handle pinch and drag. The canvas allows vertical page panning (`touch-action: pan-y`), so the page stays scrollable.

## Known limits

- These frame rates do not describe real hardware. Measure on devices before launch.
- The landscape plates come from a 1344-pixel source image and are soft at 1920 px and above. Higher-resolution originals would fix that.
- The exploded view's pin is 780 vh (680 vh on phones), shorter than before. Visitors can pause it at any point and leave by scrolling.
