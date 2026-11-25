/**
 * Build-time prerender: renders <App /> to static HTML and injects it into dist/index.html.
 * Crawlers and first paint get the full page instantly; the client then hydrates it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const indexPath = path.join(dist, 'index.html');

const template = fs.readFileSync(indexPath, 'utf8');
const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!entry) throw new Error('SSR entry not found in dist-ssr/');

const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const appHtml = render();

const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error('Root placeholder not found in dist/index.html');

// Preload the latin subsets of the two fonts used above the fold
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preloads = [/^bricolage-grotesque-latin-wght-normal.*\.woff2$/, /^inter-latin-wght-normal.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');

let html = template.replace(placeholder, `<div id="root">${appHtml}</div>`);
if (preloads) html = html.replace('</title>', `</title>\n    ${preloads}`);

// Inline the (small) stylesheet: removes a render-blocking request from the critical path
html = html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (tag, href) => {
  const css = fs.readFileSync(path.join(dist, href), 'utf8');
  return `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
});
if (/<link rel="stylesheet"[^>]*\/assets\//.test(html)) throw new Error('Stylesheet was not inlined');

fs.writeFileSync(indexPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });

const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
console.log(`✓ Prerendered index.html (${kb} kB) with ${preloads ? preloads.split('\n').length : 0} font preloads`);
