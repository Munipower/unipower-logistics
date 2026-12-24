/**
 * Insights / articles.
 *
 * Every file in `content/articles/` becomes a page at `/articles/<file-name>`.
 * The file starts with a small front matter block (title, description, date,
 * tag), the rest is ordinary Markdown. Adding a file and pushing to main is
 * all it takes: the build prerenders the page and adds it to the sitemap.
 */

import { marked } from 'marked';

const rawFiles = import.meta.glob('/content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const index = line.indexOf(':');
    if (index === -1) return;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  });
  return { data, body: match[2] };
}

function slugFromPath(path) {
  return path.split('/').pop().replace(/\.md$/i, '').trim().toLowerCase();
}

function estimateMinutes(body) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const ARTICLES = Object.entries(rawFiles)
  .map(([path, raw]) => {
    const { data, body } = parseFrontMatter(raw);
    const slug = slugFromPath(path);
    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      date: data.date || '',
      updated: data.updated || data.date || '',
      tag: data.tag || 'Insights',
      readingMinutes: data.readingMinutes ? Number(data.readingMinutes) : estimateMinutes(body),
      html: marked.parse(body, { async: false }),
    };
  })
  .filter((article) => /^[a-z0-9-]+$/.test(article.slug))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getArticle(slug) {
  return ARTICLES.find((article) => article.slug === slug) || null;
}

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatArticleDate(iso) {
  if (!iso) return '';
  const parsed = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? iso : DATE_FORMAT.format(parsed);
}
