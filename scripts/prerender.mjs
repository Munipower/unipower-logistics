/**
 * Prerenders every indexable route to a static HTML file after `vite build`.
 *
 * Crawlers that do not execute JavaScript (Bing, Baidu, most AI agents) get the
 * full markup, the route title/description/canonical and the JSON-LD. The
 * client bundle then hydrates the same tree in main.jsx.
 *
 * Files are written as `dist/<path>.html` so Cloudflare Workers static assets
 * (html_handling: auto-trailing-slash) serves `/services/sea-freight` from
 * `dist/services/sea-freight.html` with a 200, keeping URLs trailing-slash free.
 */
import { build } from 'vite';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrOut = path.join(root, '.ssr');

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: '.ssr',
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { render, ALL_PATHS, getRouteMeta } = await import(pathToFileURL(path.join(ssrOut, 'entry-server.js')).href);

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const setTitle = (html, title) => html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);

const setDescription = (html, description) =>
  html.replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeHtml(description)}" />`);

const setRobots = (html, robots) => html.replace(/<meta\s+name="robots"[^>]*\/>/, `<meta name="robots" content="${robots}" />`);

function headExtras(meta) {
  const tags = [];
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`);
    tags.push(`<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`);
  }
  tags.push(`<meta property="og:title" content="${escapeHtml(meta.title)}" />`);
  tags.push(`<meta property="og:description" content="${escapeHtml(meta.description)}" />`);
  tags.push(`<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`);
  tags.push(`<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`);
  tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`);
  if (meta.jsonLd.length) {
    const payload = JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json" id="route-json-ld">${payload}</script>`);
  }
  return tags.join('\n    ');
}

const written = [];

for (const routePath of ALL_PATHS) {
  const meta = getRouteMeta(routePath);
  const body = render(routePath);

  let html = template;
  html = setTitle(html, meta.title);
  html = setDescription(html, meta.description);
  html = setRobots(html, meta.noindex ? 'noindex, follow' : 'index, follow');
  html = html.replace('</head>', `    ${headExtras(meta)}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const relative = routePath === '/' ? 'index.html' : `${routePath.replace(/^\//, '')}.html`;
  const target = path.join(dist, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');
  written.push([routePath, relative, html.length]);
}

const today = new Date().toISOString().slice(0, 10);
const urls = ALL_PATHS.map((routePath) => {
  const loc = routePath === '/' ? 'https://unipowerlogix.org/' : `https://unipowerlogix.org${routePath}`;
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
}).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

await rm(ssrOut, { recursive: true, force: true });

console.log(`Prerendered ${written.length} routes:`);
for (const [routePath, relative, size] of written) {
  console.log(`  ${routePath.padEnd(44)} -> dist/${relative} (${(size / 1024).toFixed(1)} kB)`);
}
console.log(`sitemap.xml: ${ALL_PATHS.length} URLs`);
