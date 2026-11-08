# Hero explorations — verification inventory

Scope: three original responsive hero compositions using the same supplied portrait of Diego. Full portfolio sections are outside this iteration.

## Required checks

- Astro/TypeScript check and production build.
- All three variants: desktop 1440×900, compact desktop/tablet 768px, mobile 390×844 and narrow 320px.
- Screenshot review: typography, portrait silhouette, eye alignment, face identity, proportions, decorative overlaps, CTA prominence and footer.
- Variant switching, URL query state, browser back, tab arrow/Home/End keyboard behavior.
- Real external GitHub/LinkedIn destinations and visible keyboard focus.
- Pointer-follow eyes move within clipping masks, return to original portrait; touch/reduced motion disable tracking.
- Global pause freezes decorative animation and pointer-driven effects. Reduced motion remains readable; no hidden text after hydration.
- No horizontal page overflow, JS errors or asset 404s; images have correct intrinsic dimensions.
- Automated WCAG A/AA audit on each variant and mobile.
- Mobile animation frame sample under CPU throttling; no perpetual touch-follow loop.

## Results

Completed on 2026-11-06 using system Chrome, Playwright 1.65.0 and axe-core.

- `npm run build`: success. Astro check: 9 files, 0 errors, 0 warnings, 0 hints. Static output generated in `dist`.
- All three variants visually inspected at 1440×900 and 390×844. Additional 768px and 320px checks found no horizontal document overflow. Screenshots are in `artifacts/`.
- Corrected a mobile line-break spacing issue in Órbita, contrast of tab numbers, heading animation accessibility, the main landmark, pause-state labels and redundant history entries.
- Six axe WCAG 2/2.1/2.2 A/AA audits (three desktop, three mobile): zero violations. Automated checks complement screenshot and keyboard inspection; they are not a full accessibility certification.
- ArrowRight, Home/End, browser Back and active-tab history behavior passed. Real GitHub/LinkedIn URLs are used throughout.
- Pointer-follow, pause/resume, extreme eye positions and original-portrait restoration verified. Touch and reduced-motion modes keep the original expression and disable tracking. Offscreen and hidden-page cleanup inspected and tested by the character implementation agent.
- No page errors recorded. All portrait assets loaded successfully.
- Mobile entrance sample, development server, 4× CPU throttling, 2.5 seconds: 284 sampled frames, median 7.0ms, p95 13.9ms, one frame over 50ms and two long tasks during startup. This is a desktop emulation sample, not a physical-device guarantee. There is no permanent gaze loop on touch devices.
- Raw audit and functional results: `artifacts/qa-results.json`.

Preview server: `http://localhost:4328/` (IPv6 localhost in this session). Query links: `?v=mandarina`, `?v=orbita`, `?v=playground`.
