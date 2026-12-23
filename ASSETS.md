# ASSETS.md — Image Manifest

Project: Uni Power Logistics — overseas B2B freight-forwarding site
Design source: `DESIGN.md` (**Steel & Signal**). Superseded design: `DESIGN.v1.md`.

## Image Manifest

| # | File / path | Source | Intended usage | Status | Count |
|---|-------------|--------|----------------|--------|-------|
| 1 | `https://sc02.alicdn.com/kf/H2b6cbfb98490499e92486350221b08d8c.jpg` | `imageGenerate` (previous build) | `/services/sea-freight` media block | ready | 1 |
| 2 | `https://sc02.alicdn.com/kf/H6340d071d13341e8b02db44cee6c811fE.jpg` | `imageGenerate` (previous build) | `/services/air-freight` media block | ready | 1 |
| 3 | `https://sc02.alicdn.com/kf/Hd0faf534e895458c96fc41ae46f02604n.jpg` | `imageGenerate` (previous build) | `/services/warehousing` media block | ready | 1 |
| 4 | `https://sc02.alicdn.com/kf/H3f6935082dbb46c4bc9b184839bb881co.jpg` | `imageGenerate` (previous build) | `/services/sensitive-goods` media block; home specialist spotlight | ready | 1 |
| 5 | `https://sc02.alicdn.com/kf/Hacf3d932618642a896ce97d5c80a90abd.jpg` | `imageGenerate` (previous build) | `/services/trucking` media block; `/about` media block | ready | 1 |
| 6 | `https://sc02.alicdn.com/kf/Hb70db6a3dfbd4b2e902376716da957cet.jpg` | `imageGenerate` (previous build) | Home why-choose-us media block | ready | 1 |
| 7 | `https://sc02.alicdn.com/kf/Haf821dc72a5043178a45229fa0d2e3c2G.jpg` | `imageGenerate` (previous build) | **Retained, currently unused** — the customs-brokerage service it was made for is no longer a standalone route | unused (warning) | 0 |
| 8 | `/assets/images/placeholder.svg` | `placeholder` (base template) | Base-template artefact, no slot assigned | unused (warning) | 0 |
| 9 | `RailCorridors` (inline SVG) | authored in `src/components/sections/schematics/` | `/services/rail-freight` data visualisation | ready | 0 |
| 10 | `ExpressChannels` (inline SVG) | authored in `src/components/sections/schematics/` | `/services/express` data visualisation | ready | 0 |
| 11 | `OversizeEquipment` (inline SVG) | authored in `src/components/sections/schematics/` | `/services/oversize-cargo` data visualisation | ready | 0 |

**Images generated in this pass: 0.** The rebuild generated no new imagery. The
project remains at 7 generated images, under the 8-image ceiling.

### Delivery: the live images are served from the platform CDN

The publish pipeline uploads images under `public/assets/images/` to the platform
CDN, records the result in `.accio/cdn-assets.json`, and then **archives the local
copy** into `cdn-assets/images/<content-hash>-<name>.jpg`. Once that has happened
the local path no longer exists in the repository, so a build that still referenced
`/assets/images/<name>.jpg` would ship a site whose images 404 — which is exactly
what happened on the first rebuild of this project, and it was caught by the
public-URL asset check rather than by the build.

The source therefore keeps every image URL in one place, `src/data/images.js`,
keyed by role, and the components and service data reference `IMAGES.<key>`. That
map is the only place an image URL should be edited.

Each entry corresponds to one `entries[*]` record in `.accio/cdn-assets.json`,
which also stores the `originalPath` and the `archivedPath` of the same file. All
six live URLs were confirmed returning `200 image/jpeg` from the published site.

### Why no new images were generated

The redesign added three services that had no existing photography — China–Europe
rail, express, and oversize cargo — and the budget was already at seven of eight.
Rather than exceed it or reuse a port photograph for a rail service, those three
service pages carry authored data visualisations instead. That choice is also the
right one on the merits: the design system's whole premise is a tabular, engineered
data voice, and each diagram states values the client actually publishes — the
three fixed rail corridors, the Alashankou and Horgos crossings, the 26-country
coverage and the 15–22 day window; the three express carriers and the five-step
door-to-door chain; and the open-top, flat-rack and platform equipment used for
non-standard cargo. The design contract permits this explicitly: use real freight
imagery *or a data visualisation that carries real values*.

### Unused assets reported as warnings

`customs-docs.jpg` and `placeholder.svg` are present but referenced by no route.
No page content was invented to consume them. `customs-docs.jpg` is the natural
image for a future documentation-and-clearance page, which is why it was kept
rather than deleted.

### Content-integrity statement

All retained photographs are **concept imagery**, not photographs of Uni Power
Logistics facilities, staff or shipments. They were generated in the previous pass
with prompts that excluded readable text, logos, brand names, watermarks and
people's faces, and none of them were taken from the reference sites. Captions in
the UI carry the words "illustrative industry photography" so the imagery is never
mistaken for evidence of the company's own premises or cargo.

The three schematics are schematic, not geographic: they show relationships and
published values, and they deliberately avoid drawing borders, coastlines or
coordinates that could be read as factual geography.

## Font Assets

Self-hosted under `public/fonts/` — local `@font-face` only, no external font CDN:

| File | Family / weight | Size |
|------|-----------------|------|
| `archivo-600-latin.woff2` | Archivo 600 | 13 KB |
| `publicsans-400-latin.woff2` | Public Sans 400 | 26 KB |
| `publicsans-500-latin.woff2` | Public Sans 500 | 26 KB |
| `publicsans-600-latin.woff2` | Public Sans 600 | 26 KB |

Bundle-weight trade-off: ~91 KB of latin-subset woff2 for the two families the
design system declares, loaded with `font-display: swap`. Both families are
licensed under the SIL Open Font License. This replaces the previous Poppins +
Inter set, which was removed once no stylesheet referenced it; shipping both would
have been ~73 KB of dead weight. Only the `latin` subset is shipped.

## Photo and video slots deliberately left empty

- **No client logo wall and no testimonial band.** The client publishes no client
  logos and no named quotations, so the post-hero credibility strip carries
  verified storefront facts instead. Substituting stock logos would have been a
  fabrication.
- **No map asset.** A map requires geographic coordinates that cannot be verified.
  Coverage is expressed as region tabs, real UN/LOCODE destination codes, and a
  corridor schematic. The contact page presents the Shenzhen address as structured
  text.
- **No hero photograph.** The design specifies the hero as a single-hue navy ramp.
- **No rate card, price table or calculator.** The client decided against
  publishing freight rates; the quote form collects requirements and hands them to
  a human.
