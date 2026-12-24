# Uni Power Logistics — unipowerlogix.org

English-language B2B lead-generation site for **Shenzhen Uni Power Logistics Co., Ltd.**
(React 18 + Vite 5, single-page app, static output in `dist/`).

- Production domain: <https://unipowerlogix.org>
- Design system: see `DESIGN.md` ("Steel & Signal")
- Deployment steps: see `DEPLOY.md`
- Asset inventory: see `ASSETS.md`

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # serve the built dist/
```

Requires Node 20 or newer.

## Structure

| Path | Purpose |
|---|---|
| `index.html` | Shell document, static Organization / WebSite JSON-LD, Open Graph tags |
| `src/App.jsx` | Routes and layout frame |
| `src/pages/` | One component per route (services, trade lanes, quote, contact …) |
| `scripts/prerender.mjs` | Post-build step: renders every route to static HTML and writes the sitemap |
| `src/utils/analytics.js` | GA4 loader, page views and lead/contact events (inactive while the ID is empty) |
| `src/components/` | Layout, sections, schematics, forms |
| `src/data/` | Company facts, services, trade lanes (`lanes.js`), FAQs, navigation |
| `src/seo/` | Per-route title, description, canonical, JSON-LD (`meta.js`, `Seo.jsx`, `site.js`) |
| `public/` | Static files copied to `dist/`: images, fonts, `robots.txt` |
| `content/articles/` | Insights articles as Markdown files; each file becomes `/articles/<file-name>` |
| `wrangler.jsonc` | Cloudflare Workers static-asset config (`dist`, SPA fallback) |

## Publishing an article

Create a Markdown file in `content/articles/` — the file name becomes the URL
slug (`my-new-note.md` → `/articles/my-new-note`) and must be lowercase
letters, digits and hyphens. Start the file with this header, then write normal
Markdown:

```markdown
---
title: "How to read a DDP quotation"
description: "One or two sentences used for the index card, search results and social previews."
date: 2027-01-15
tag: Import basics
---

Opening paragraph …

## A section heading
```

Commit and push to `main` (or add the file through the GitHub web editor); the
Cloudflare build prerenders the page, adds it to `sitemap.xml` and publishes it
within a few minutes. No route or sitemap edits are needed.

## Content rules

Every company fact on the site comes from the client's published material
(website, Alibaba storefront, licence). Do not add claims — certifications,
customer logos, testimonials, transit times or prices — that are not sourced.
Freight rates are intentionally not displayed: all pricing goes through the
quote form and the registration portal at <http://ops.unipowerlogix.com/>.
