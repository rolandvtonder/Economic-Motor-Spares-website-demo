/*
  Prerender. Runs after the client and SSR builds (see `npm run build`).

  For every route it renders the React tree to HTML, injects the page's own
  <head> (title, description, canonical, social tags, JSON-LD) and writes
  dist/<route>/index.html. The browser then hydrates that HTML, so search
  engines get complete content and metadata without running any JavaScript.
  It also writes 404.html, sitemap.xml and robots.txt.
*/
import {mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr', 'entry-server.js');

const {render, routes, notFound, SITE_URL} = await import(pathToFileURL(ssr).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const page = (route) => {
  const {html, head} = render(route);
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
};

for (const route of routes) {
  const dir = path.join(dist, route.path);
  await mkdir(dir, {recursive: true});
  await writeFile(path.join(dir, 'index.html'), page(route));
  console.log('prerendered', route.path);
}
await writeFile(path.join(dist, '404.html'), page(notFound));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>${
      r.image
        ? `
    <image:image><image:loc>${SITE_URL}/media/${r.image}</image:loc></image:image>`
        : ''
    }
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

const demo = process.env.VITE_DEMO === '1';
await writeFile(
  path.join(dist, 'robots.txt'),
  demo
    ? `# Demo build: keep this preview out of search engines.
User-agent: *
Disallow: /
`
    : `User-agent: *
Allow: /
Disallow: /404.html

Sitemap: ${SITE_URL}/sitemap.xml
`,
);
// GitHub Pages runs Jekyll unless told not to; it would hide nothing here,
// but skipping it makes deploys faster and predictable.
await writeFile(path.join(dist, '.nojekyll'), '');
console.log('wrote sitemap.xml and robots.txt');

await rm(path.join(root, 'dist-ssr'), {recursive: true, force: true});
