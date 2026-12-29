// Runs after `vite build`: writes the page text into the HTML itself, once per
// language, so Google can read it without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = join(root, 'dist-ssr');
const { render, renderHead, LANG_PATH, SITE_URL } = await import(
  pathToFileURL(join(ssr, 'entry-server.js')).href
);

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const HEAD = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('prerender: index.html markers not found');
}

for (const [lang, path] of Object.entries(LANG_PATH)) {
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(HEAD, () => renderHead(lang))
    .replace(ROOT, () => `<div id="root">${render(lang)}</div>`);
  const file = join(dist, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`prerendered ${path} (${Math.round(html.length / 1024)} kB)`);
}

const today = new Date().toISOString().slice(0, 10);
const links = Object.entries(LANG_PATH)
  .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}" />`)
  .join('\n');
const urls = Object.values(LANG_PATH)
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n${links}\n  </url>`)
  .join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
);
rmSync(ssr, { recursive: true, force: true });
