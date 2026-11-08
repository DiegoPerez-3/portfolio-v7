# Órbita — full portfolio verification

Completed 2026-11-06. Source of personal and project facts: portfolio-v5/src/content/site.ts. The original hero comparison is preserved at /exploraciones/; its earlier QA is in QA-HERO-LAB.md.

## Occasional blink and contact hover wink — 2026-11-06

- Hero blinking observed without pointer movement and on mobile: 90ms close, 35ms hold, 150ms open, with a variable 4–7-second browser timeout between cycles. No continuous blink RAF while waiting. Eye-tracking extremes remain -57/-55 on the left and +5/+7 on the right; the original gaze masks and portrait are unchanged.
- Open/closed frames inspected at real display size. The separate blink mask slightly overlaps the original opening to avoid white/amber edge slivers; original upper lashes and illustration style remain intact. Final closed frame: `artifacts/blink-wink/hero-closed-refined.png`.
- Contact is normal at rest, winks on fine-pointer hover, and returns on leave in 130ms. Before/after bounding boxes are identical. Rapid enter/leave, viewport exit, failed network request and scoped image-decode failure all return/retain the normal image. No new button or tab stop; touch does not activate hover.
- Independent review verified pause mid-blink, reduced motion, hidden-page/viewport cleanup and clean reentry scheduling. Mobile observed two complete roughly 270ms cycles, with gaze idle. No queued bursts after resuming.
- Final build checks 19 files with zero errors, warnings or hints. Desktop/mobile axe WCAG 2/2.1/2.2 A/AA returned zero violations. Stable cold loads had no JS errors; a development HMR error during concurrent edits did not reproduce after reload or in production.
- Chrome mobile emulation at 390×844, 4× CPU slowdown: the 8-second hero sample included a blink, p95 frame interval 7.1ms and zero frames over 50ms. The initial whole-page scroll had two long tasks (60/56ms), maximum frame 62.5ms. A fresh page load with cached assets and the same entrance animations had p95 27.9ms, no long tasks and no frames over 50ms. These are desktop-emulation observations, not a physical-device guarantee.
- No horizontal overflow; no additional images or dependencies. Focused inventory, raw results, implementation notes and screenshots: `artifacts/blink-wink/`.

## Character expressions and motion iteration — 2026-11-06

- Built-in image generation edited the original portrait into curious and wink variants for About and Contact. Both remain transparent 1122×1402 PNGs; originals and exact prompts are retained in `artifacts/character-expression-prompts.json`. Hero identity and eye masks remain unchanged.
- Hero iris centers now compensate for the original right-facing illustration, with a shared ±31-unit horizontal movement. Left/center/right, pause/resume, live reduced motion, touch and viewport exit/reentry verified. See `artifacts/gaze-correction/verification.json` and `directions.png`.
- Added React Bits TiltedCard to three project illustrations and About, title entrances/hover waves via SplitText, and Magnet to the capability symbol. Eight React Bits components are now integrated. Fine-pointer motion is disabled on touch; spring RAF stops on settling, pause, hidden tab or viewport exit.
- Focused independent review verified hover → keyboard focus resets, pause, live reduced motion and all four touch-disabled tilt instances. Fixed the heading color selector regression introduced by the new SplitText wrappers.
- Build: 18 checked files, zero errors, warnings or hints; both static routes built. Desktop and mobile axe WCAG 2/2.1/2.2 A/AA: zero violations after aligning project-button and brand accessible names with their visible labels. No JS errors. Project image disclosure toggle still works.
- No horizontal overflow at 1440, 768, 390 or 320px. Desktop/mobile screenshots of About and Contact, plus desktop project motion, are in `artifacts/orbit-life-*.png`.
- Production mobile emulation at 390×844 with 4× CPU slowdown: a 5-second whole-page scroll sampled 393 frames, median 7.1ms, p95 27.8ms, maximum 48.6ms, zero frames over 50ms and zero long tasks. All four tilts stayed disabled and hero tracking idle. This is a desktop-emulation sample, not a physical-device guarantee.
- Six optimized WebP assets total 473824 bytes (about 463 KiB). The two new expressions add 137118 bytes and load below the fold. Raw iteration results: `artifacts/orbit-life-qa-results.json`.

The sections below record the initial full-portfolio baseline, before this iteration.

## Coverage

- Chosen Órbita hero and exact supplied character, pointer-follow eyes, desktop scroll parallax, seven React Bits components and original conceptual project illustrations.
- Three product cases, four commercial disclosures, six capability tabs, professional history, education, AI workflow and LinkedIn/GitHub contact.
- Persistent motion pause, live reduced-motion mode, keyboard navigation, touch behavior, local message preparation and clipboard feedback.
- Desktop 1440×900, mobile 390×844, tablet 768px and narrow 320px; closed and expanded content states. All major sections received screenshot inspection.
- Exploratory paths: disabled JavaScript/pre-hydration form, clipboard denial/manual selection, whitespace-only message, editing after preparation, mobile menu Escape/Tab and motion pause across reload.

## Results

- Production build passed: 17 checked files, 0 errors, 0 warnings, 0 hints. Two static pages built: / and /exploraciones/.
- Final axe WCAG 2/2.1/2.2 A/AA audits: zero violations at 1440px and 390px. Manual keyboard and screenshot checks complement the automated audit.
- Navigation anchors, mobile menu focus/Tab/Escape, all three case buttons and summaries, commercial disclosures, capability End/wrap navigation and education details passed.
- Contact preparation and clipboard copy passed. Editing resets the preview. The contact implementation agent also tested missing/whitespace input, the 2000-character limit, clipboard denial and manual selection. Independent review confirmed that fields and submit remain disabled without JavaScript, avoiding accidental GET submissions.
- Pause persists across reload and stops eye tracking; reduced motion leaves the original portrait and readable text. Desktop-only hover/eye/parallax work is gated. The mobile ribbon is static; decorative loops pause offscreen.
- No horizontal document overflow at 1440, 768, 390 or 320px. On 390×844, the hero is 844px tall and its main CTA ends at 714px, inside the first viewport. No JS errors or missing image assets recorded.
- Product art remains explicitly conceptual. Real project statuses, VOZ open-source attribution and incomplete degree status are preserved. No invented product demo, email, CV or client links.
- Optimized image output totals 336706 bytes: portrait 88864, POS 105096, Hub 59772, VOZ 82974. Original PNGs retained. Subsequent images load lazily and the shared portrait URL is reused.

## Mobile performance sample

Production preview, Chrome mobile emulation 390×844 with 4× CPU slowdown, 4.5-second scroll across the entire page:

- 465 sampled frames; median 7.0ms; p95 20.8ms.
- Zero frames over 50ms; zero long tasks.
- Character idle, ribbon static and no horizontal overflow throughout.

This is a desktop emulation measurement, not a claim about every physical phone. No physical-device test was available.

## Artifacts and local review

- Raw results: artifacts/orbit-qa-results.json.
- Final desktop hero: artifacts/orbit-desktop-final.png.
- Final mobile hero: artifacts/orbit-mobile-final.png.
- Complete desktop composition: artifacts/orbit-portfolio-final.png.
- Additional section, breakpoint, reduced-motion, contact and expanded-case screenshots: artifacts/orbit-*.png and artifacts/contact-*.png.
- User preview remains at http://localhost:4328/. Temporary production test server and test browser were closed after QA.
