# Diego Pérez — Órbita

Complete Astro + React portfolio based on the chosen Órbita direction and the verified information in portfolio v5. Uses the same illustrated portrait supplied by Diego.

- Full-bleed lilac hero with central portrait, oversized name and pointer-follow eyes, recentered for a balanced left/right gaze.
- The same character with a curious expression in About and a friendly wink on Contact hover, generated from the original cutout. The hero also blinks occasionally, including on mobile.
- Three product cases: DeltaNube POS, Delta Nube Hub and DeltaNube VOZ. Real statuses, complete stack and attribution are preserved; new illustrations are explicitly conceptual.
- Commercial collaborations, six capability layers, personal journey, experience, education and AI workflow.
- Verified LinkedIn/GitHub contact links and an optional local message composer. The form never sends a message; its fields and submit control stay disabled before hydration.
- Responsive navigation, keyboard-accessible tabs/disclosures, persistent motion pause and live reduced-motion support.

Portfolio v5 and v6 were used as read-only references. The original three hero explorations remain at `/exploraciones/`.

## Run

```sh
npm install
npm run dev -- --port 4328
```

Open `http://localhost:4328/`. Original proposals: `/exploraciones/?v=mandarina`, `/exploraciones/?v=orbita`, `/exploraciones/?v=playground`.

```sh
npm run check
npm run build
```

## Implementation

Astro with a React island, locally hosted Bricolage Grotesque and DM Sans, GSAP, and eight adapted React Bits components: SplitText, Magnet, AnimatedContent, ScrollReveal, ScrollVelocity, GlareHover, DecryptedText and TiltedCard. The character asset was prepared from Diego's supplied illustration using built-in image generation to remove the background, preserving the original character. Two expression edits preserve the same character, wardrobe, pose and transparent 1122×1402 canvas; exact prompts and source paths are in `artifacts/character-expression-prompts.json`. Original PNGs are retained; Astro serves optimized WebP derivatives (about 463 KiB for all three portrait expressions and three product illustrations combined). Below-fold images load lazily.

Project illustrations and About gently tilt on desktop pointer input. Section and project titles use SplitText entrances and hover waves, and the capability symbol reacts with Magnet. TiltedCard's spring loop runs on demand, stops when settled or offscreen, and is disabled for touch, reduced motion and the user's pause control. No new runtime dependency was introduced for this iteration.

The eye overlay is a custom SVG rig aligned to the 1122×1402 image. Amber irises move within clipped eye openings; the original bitmap remains visible at rest. Pointer tracking is limited to fine mouse input and uses GSAP quickTo. Pause, reduced motion, viewport visibility, document visibility and cleanup are supported. Mobile uses short entrance animations, a static ribbon and the original portrait without pointer tracking. Decorative loops pause outside the viewport; desktop parallax uses native scrolling, without pinning or scroll hijacking.

Hero blinking uses a separate skin-toned SVG eyelid overlay: 90ms close, 35ms closed and 150ms open, with one browser timeout waiting 4–7 seconds between cycles. It works without pointer movement and on touch; pause, reduced motion, hidden tabs and viewport exit reopen the eyes and cancel pending work. Contact reuses the normal and wink assets in a 130ms crossfade on fine-pointer hover; it stays normal on mobile and if the alternate image fails to load or decode. No new images or runtime dependencies were added for these gestures. Evidence is in `artifacts/blink-wink/`.

Content: `src/data/portfolio.ts`. Main composition: `src/components/Portfolio.tsx` and `src/styles/portfolio.css`. Contact: `src/components/ContactSection.tsx` and `src/styles/contact.css`. Optimized asset generation and SEO metadata: `src/pages/index.astro`.

Attribution and license information: `THIRD_PARTY_NOTICES.md`. Verification notes: `QA.md`; screenshots and raw results: `artifacts/`.
