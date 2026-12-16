# Pruven Studio

Pruven is an independent software company building its own products and custom software for clients. This Astro site presents Zeke, rtboard, the studio’s services and its project booking options.

## Development

```sh
bun install --frozen-lockfile
bun run dev
bun run build
bun run test
```

Development runs at `http://localhost:4321`. The build checks Astro and TypeScript, then generates both `/` and `/contact/` in `dist/`. Playwright runs against the production build and starts its own test server. Install Chromium with `bunx playwright install chromium` if needed.

Set `SITE_URL` in `.env` before a production build to configure canonical URLs, social URLs, robots.txt and the sitemap. Deploy `dist/` to a static host.

## Design

The site uses a white and cobalt-blue visual system built around the [Dithered wave](https://designs.here/designs/dither-wave/) retrieved through the designs.here MCP server. The animated wave rises from the white hero; dot patterns carry into product surfaces, the studio, contact section and footer.

- `src/assets/dither-wave.svg`: the original inline wave artwork.
- `src/styles/designs-here/dither-wave.css`: the component styles, with wave colors resolved on the SVG to support local accent overrides.
- `src/components/DitherWave.astro`: scoped SVG identifiers and an accessible animation control.
- `src/styles/global.css`: the white palette, typography, layouts and responsive adaptations.

The design is used under the [designs.here licence](https://designs.here/licence/), which allows use in this site. Earlier designs.here section styles remain available as source references but are not loaded. Their mobile section padding and keyboard-key font declarations include local CSS corrections.

Host Grotesk and DM Mono are self-hosted; their SIL OFL licences are in `public/licenses/`. Icons are Lucide. Product interfaces are native HTML and CSS. There are no remote font, image or shader requests on page load. The wave has a pause control and stops for reduced motion. It renders without JavaScript.

## Content and interactions

- `src/components/`: homepage sections, shared navigation, footer and contact section.
- `src/data/product.ts`: product descriptions, destinations and Zeke installation commands.
- `src/data/studio.ts`: service and process content.
- `src/scripts/site.ts`: clipboard and accessible mobile menu behavior.
- `src/scripts/visuals.ts`: visibility, pause and reduced-motion handling for the wave.
- `src/scripts/booking.ts`: Cal.com’s lazy-loaded booking popup and direct-link fallback.
- `tests/`: responsive layout, local assets, product links, clipboard, navigation, reduced motion and booking checks.

The site retains the real Zeke and rtboard links and Cal.com destinations. There are no invented customer names, testimonials, pricing or performance statistics. The product interfaces demonstrate the documented workflows. Previous visual-effect source files remain available but are not loaded by the redesigned pages.
