# Diego Pérez · Portfolio V7

Bilingual Astro + React portfolio for remote full-stack roles. Spanish is at `/` and English at `/en/`. Each static page has localized metadata and content. The language link follows the current section, project, experience or education entry.

- Illustrated portrait with pointer tracking, blinking, an alternate expression in About and a wink in Contact.
- DeltaNube POS, Delta Nube Gastronomía and Pulso with actual screenshots, technical decisions and expandable case details. The first two screenshots come from Delta Nube’s product site assets. Pulso shows the sample Projects workspace from its browser demo.
- Live client work for PITT Burgers, La Muruna, Perfumería Mayorista and Estancia Bonita.
- Skills, professional experience, completed education, GitHub and LinkedIn. The optional contact composer only prepares a draft in the browser.

## Content updates

Use `src/data/portfolio.ts` for project information, skills, experience and education. The credential and repository links are shared by both languages.

- The Education section links to the Coderhouse credential on POK. Astro builds a WebP preview from `Coderhouse.png` and serves `Coderhouse.pdf` unchanged. Keep both originals at the project root.
- Replace `links.pulso` with the public GitHub URL once the code is released under an open-source license. This updates the project status and link.

The two routes reuse `src/components/PortfolioPage.astro`. Keep screenshots keyed by project ID and use demonstration data. Deep links include `/#delta-pos`, `/#delta-gastronomia`, `/#pulso`, `/#sitios`, `/#experiencia` and `/#formacion`. Prefix the hash with `/en/` for English.

## GitHub Pages

Select GitHub Actions in Settings → Pages → Build and deployment. The Pages workflow builds on pushes to main with `PAGES_BASE=/portfolio-v7/` and publishes the static output. Use the same variable for both build and preview to test the project path locally. Default local development still uses `/`.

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

Astro with a React island, locally hosted Bricolage Grotesque and DM Sans, GSAP, and eight adapted React Bits components: SplitText, Magnet, AnimatedContent, ScrollReveal, ScrollVelocity, GlareHover, DecryptedText and TiltedCard. The character asset was prepared from Diego's supplied illustration using built-in image generation to remove the background, preserving the original character. Two expression edits preserve the same character, wardrobe, pose and transparent 1122×1402 canvas; exact prompts and source paths are in `artifacts/character-expression-prompts.json`. Original PNGs are retained; Astro serves optimized WebP derivatives at build time. Below-fold images load lazily.

Project screenshots and About gently tilt on desktop pointer input. Section titles use SplitText entrances and hover waves, and the capability symbol reacts with Magnet. TiltedCard's spring loop runs on demand, stops when settled or offscreen, and is disabled for touch, reduced motion and the user's pause control. No new runtime dependency was introduced for this iteration.

The eye overlay is a custom SVG rig aligned to the 1122×1402 image. Amber irises move within clipped eye openings; the original bitmap remains visible at rest. Pointer tracking is limited to fine mouse input and uses GSAP quickTo. Pause, reduced motion, viewport visibility, document visibility and cleanup are supported. Mobile uses short entrance animations, a static ribbon and the original portrait without pointer tracking. Decorative loops pause outside the viewport; desktop parallax uses native scrolling, without pinning or scroll hijacking.

Hero blinking uses a separate skin-toned SVG eyelid overlay: 90ms close, 35ms closed and 150ms open, with one browser timeout waiting 4–7 seconds between cycles. It works without pointer movement and on touch; pause, reduced motion, hidden tabs and viewport exit reopen the eyes and cancel pending work. Contact reuses the normal and wink assets in a 130ms crossfade on fine-pointer hover; it stays normal on mobile and if the alternate image fails to load or decode. No new images or runtime dependencies were added for these gestures. Evidence is in `artifacts/blink-wink/`.

Content: `src/data/portfolio.ts`. Main composition: `src/components/Portfolio.tsx` and `src/styles/portfolio.css`. Contact: `src/components/ContactSection.tsx` and `src/styles/contact.css`. Optimized asset generation and SEO metadata live in `src/components/PortfolioPage.astro`.

Attribution and license information: `THIRD_PARTY_NOTICES.md`. Earlier verification notes are in `QA.md`. Local screenshots and raw results are in `artifacts/`.
