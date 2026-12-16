# White dithered redesign

Pruven’s current design uses white backgrounds, black typography and cobalt-blue dithered graphics. The homepage hero uses the real [Dithered wave](https://designs.here/designs/dither-wave/) supplied by the designs.here MCP. The wave runs across the page width and dissolves into white above the main content. Product surfaces, studio graphics, the contact section and the large footer wordmark repeat the dot treatment.

## Implementation

- `src/assets/dither-wave.svg`: the original designs.here SVG, rendered inline without network requests.
- `src/styles/designs-here/dither-wave.css`: the original design CSS.
- `src/components/DitherWave.astro`: unique SVG identifiers and shared accessible pause controls.
- `src/styles/global.css`: white theme, responsive layouts and project adaptations.
- `src/scripts/visuals.ts`: visibility, pause and reduced-motion handling.

The previous workbench hero was replaced. Service cards now use open columns and rules, product previews use white surfaces, and contact and footer share the light palette. The sharing card was regenerated to match. Existing product links and Cal.com booking destinations are preserved. No prices, business details, testimonials or performance figures were invented.

## Verification

The production build passes with zero errors, warnings or hints. Both pages were checked at 1440, 1024, 820, 768 and 390px, with no horizontal overflow, failed assets, unexpected external requests or browser exceptions. The 14 existing checks cover responsive layouts, booking, mobile navigation, product links, clipboard handling, reduced motion and content without JavaScript. Two additional tests check that the actual wave pause control is reachable and that reduced motion stops the animation on desktop and mobile.

Desktop and mobile screenshots were reviewed. The wave was adjusted to eliminate its hard edge, and the mobile pause control was fixed so the hero’s transparent layout could not intercept clicks. The source wave renders without JavaScript; JavaScript adds its pause and visibility behavior.

The frontend skill’s strict starter-layout and performance audits from the previous revision were not rerun. No performance score is claimed. No deployment was performed.
