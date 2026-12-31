# Third-party notices

## React Bits

This portfolio incorporates the following React Bits components by David Haz, adapted from portfolio v6:

- `src/components/reactbits/SplitText.tsx` — [upstream SplitText](https://github.com/DavidHDev/react-bits/blob/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/TextAnimations/SplitText/SplitText.tsx)
- `src/components/reactbits/Magnet.tsx` — [upstream Magnet](https://github.com/DavidHDev/react-bits/blob/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/Animations/Magnet/Magnet.tsx)
- `src/components/reactbits/AnimatedContent.tsx` — [upstream AnimatedContent](https://github.com/DavidHDev/react-bits/blob/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/Animations/AnimatedContent/AnimatedContent.tsx)
- `src/components/reactbits/ScrollReveal.tsx` and `.css` — [upstream ScrollReveal](https://github.com/DavidHDev/react-bits/tree/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/TextAnimations/ScrollReveal)
- `src/components/reactbits/ScrollVelocity.tsx` and `.css` — [upstream ScrollVelocity](https://github.com/DavidHDev/react-bits/tree/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/TextAnimations/ScrollVelocity)
- `src/components/reactbits/GlareHover.tsx` and `.css` — [upstream GlareHover](https://github.com/DavidHDev/react-bits/tree/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/Animations/GlareHover)
- `src/components/reactbits/DecryptedText.tsx` — [upstream DecryptedText](https://github.com/DavidHDev/react-bits/blob/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/TextAnimations/DecryptedText/DecryptedText.tsx)
- `src/components/reactbits/TiltedCard.tsx` and `.css` — [upstream TiltedCard](https://github.com/DavidHDev/react-bits/tree/4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4/src/ts-default/Components/TiltedCard)

Source revision: `4dc7b5b7772e1217c8fb8d2a7aa074302180e5b4`. Documentation: [reactbits.dev](https://reactbits.dev/).

Local adaptations preserve readable server-rendered content, support a `disabled` prop and live reduced-motion preferences, bound magnetic movement, shorten entrances on small screens and coarse pointers, and reveal content immediately when keyboard focus enters an animated container. `useMotionPreference.ts` is a local integration helper.

In v7, SplitText keeps a static visually hidden text copy for assistive technology and animates a separate `aria-hidden` span with GSAP `aria: 'none'`. This preserves heading and paragraph semantics while avoiding prohibited accessible labels on generic spans; the visible text remains rendered in the initial HTML.

ScrollReveal retains the original per-word progress animation on desktop, uses a short one-time entrance on coarse pointers and mobile screens, and supplies separate accessible text. ScrollVelocity stops its animation-frame scheduler entirely when paused, offscreen or in a hidden tab; mobile uses gentler speed without skew, and reduced motion renders one wrapping copy. GlareHover uses the upstream light profiles in a CSS transform-only hover/focus sweep, gated to fine pointers. DecryptedText keeps a static accessible copy, disables synthetic hover effects on touch, and suspends its timers outside the viewport or in hidden tabs. These components share the site's pause control and live reduced-motion preferences.

TiltedCard is a lightweight children-based wrapper using the upstream pointer normalization and damped spring integrator. Its scoped animation-frame loop runs only while the tilt is settling, and stops on pause, reduced motion, coarse pointers, keyboard focus, viewport exit, hidden tabs, and unmount. It omits automatic floating, gyroscope permissions, global pointer tracking, tooltips and card flipping. The wrapper adds no interactive role and preserves the semantics of its child links and buttons.

The full upstream **MIT + Commons Clause License Condition v1.0**, including copyright (c) 2026 David Haz and its permission notice, is preserved in [`src/components/reactbits/LICENSE.md`](src/components/reactbits/LICENSE.md). The components are used as part of this portfolio website, not redistributed as a standalone component library.

## Dependencies and fonts

- [Barlow Condensed](https://github.com/jpt/barlow) is bundled under the [SIL Open Font License 1.1](public/licenses/barlow-condensed.txt).

- [GSAP](https://gsap.com/), ScrollTrigger, SplitText and [@gsap/react](https://github.com/greensock/react): package licenses are included in their distributions. GSAP is available under its [standard license](https://gsap.com/community/standard-license/).
- [Motion](https://motion.dev/), [React](https://react.dev/) and [Astro](https://astro.build/): license notices are included in their respective packages.
- [Bricolage Grotesque](https://fontsource.org/fonts/bricolage-grotesque) and [DM Sans](https://fontsource.org/fonts/dm-sans): locally hosted through Fontsource; their font licenses are included in the installed packages.

Exact installed dependency versions are recorded in `package-lock.json`.
