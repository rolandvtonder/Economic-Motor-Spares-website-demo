/*
  Image pipeline. Run with `npm run images`.

  Builds the favicon, app icons, logo PNG and the 1200x630 social-share image
  from the placeholder brand mark below (the same drawing as
  src/components/Logo.tsx). ⚠️ TODO: when the client sends their own logo,
  point LOGO_SVG at it (or replace the markup) and re-run.

  Output goes to public/ and public/media/.
*/
import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.resolve(here, '../public');
const OUT = path.join(PUB, 'media');
await mkdir(OUT, {recursive: true});

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">
  <rect x="1" y="1" width="62" height="62" rx="16" fill="#e3242b"/>
  <path d="M27 14h25l-2.6 7.5H35.6l-1.4 4.4h12.4l-2.5 7.2H31.8l-1.5 4.6H44l-2.6 7.5H16.4z" fill="#fff"/>
  <path d="M8 31h11M5 38h11M10 45h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
</svg>`;
const mark = Buffer.from(LOGO_SVG);

await sharp(mark).resize(320).png().toFile(path.join(OUT, 'logo.png'));
await sharp(mark).resize(32).png().toFile(path.join(PUB, 'favicon-32.png'));
await sharp(mark).resize(180).flatten({background: '#141416'}).png().toFile(path.join(PUB, 'apple-touch-icon.png'));
await sharp(mark).resize(192).png().toFile(path.join(PUB, 'icon-192.png'));
await sharp(mark).resize(512).png().toFile(path.join(PUB, 'icon-512.png'));
console.log('logo + icons');

/* Social share image, 1200x630: mark on charcoal, name, address, numbers. */
const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <pattern id="c" width="40" height="40" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="#ffffff" opacity="0.05"/><rect x="20" y="20" width="20" height="20" fill="#ffffff" opacity="0.05"/>
    </pattern>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#141416"/><stop offset="1" stop-color="#232326"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#c)"/>
  <rect x="0" y="560" width="1200" height="70" fill="#e3242b"/>
  <text x="430" y="250" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-style="italic" font-size="96" fill="#fff">ECONOMIC</text>
  <text x="434" y="312" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" letter-spacing="2">MOTOR SPARES &amp; SERVICE CENTRE</text>
  <text x="434" y="380" font-family="Arial, sans-serif" font-size="28" fill="#c9c9cc">91 Belgravia Road, Athlone, Cape Town</text>
  <text x="434" y="424" font-family="Arial, sans-serif" font-size="28" fill="#c9c9cc">083 696 7278  ·  021 696 7278</text>
  <text x="600" y="606" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="26" fill="#fff" letter-spacing="6">RIGHT PART. HONEST ADVICE. DELIVERED.</text>
</svg>`);
await sharp(og)
  .composite([{input: await sharp(mark).resize(280).png().toBuffer(), left: 100, top: 150}])
  .jpeg({quality: 86})
  .toFile(path.join(OUT, 'og-image.jpg'));
console.log('og-image');
