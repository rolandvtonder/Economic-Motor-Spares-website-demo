/*
  Image pipeline. Run with `npm run images`.

  Builds the favicon, app icons, logo PNG and the 1200x630 social-share image
  from the client's logo, redrawn as SVG from their shop sticker (the same
  drawing as src/components/Logo.tsx). ⚠️ TODO: if the client sends the
  original vector logo, swap it in below and re-run.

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

/* Full wordmark: black "ECONOMIC" with the red edge stroke, over the red bar.
   librsvg has no italic Arial Black and ignores textLength, so the slant is a
   skew and the width comes from the font size (stretched to logo height). */
const wordmark = (ink = '#111113') => `
  <path d="M58 14h16L52 104H36z" fill="#e3242b"/>
  <text x="87" y="80.3" transform="skewX(-12) scale(1 1.22)" fill="${ink}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="84">ECONOMIC</text>
  <path d="M26 106h570l-7 38H18z" fill="#e3242b"/>
  <text x="306" y="134" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif" font-weight="700" font-size="22" textLength="540" lengthAdjust="spacingAndGlyphs">MOTOR SPARES &amp; MECHANICAL REPAIRS CENTRE</text>`;

/* Square mark for icons: slanted "E" over the red bar, on white. */
const MARK = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">
  <rect x="1" y="1" width="62" height="62" rx="14" fill="#fff"/>
  <path d="M17 10h6l-8 34H9z" fill="#e3242b"/>
  <path d="M26 10h28l-2 8H35l-1.2 5.2h13.6l-1.8 7.6H32l-1.4 5.6h15l-2 8H18.6z" fill="#111113"/>
  <path d="M8 48h50l-2 8H6z" fill="#e3242b"/>
</svg>`);

await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" width="1200" height="300">${wordmark()}</svg>`))
  .png()
  .toFile(path.join(OUT, 'logo.png'));
await sharp(MARK).resize(32).png().toFile(path.join(PUB, 'favicon-32.png'));
await sharp(MARK).resize(180).flatten({background: '#ffffff'}).png().toFile(path.join(PUB, 'apple-touch-icon.png'));
await sharp(MARK).resize(192).png().toFile(path.join(PUB, 'icon-192.png'));
await sharp(MARK).resize(512).png().toFile(path.join(PUB, 'icon-512.png'));
console.log('logo + icons');

/* Social share image, 1200x630: the wordmark on a white plate, like the
   sticker, with the red edge stripes and the shop's details. */
const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <path d="M40 0h22L30 630H8z" fill="#e3242b"/>
  <path d="M1138 0h22l32 630h-22z" fill="#e3242b"/>
  <g transform="translate(150 70) scale(1.5)">${wordmark()}</g>
  <text x="600" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="40" fill="#111113">All types of mechanical repairs</text>
  <text x="600" y="430" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" fill="#333">91 Belgravia Road, Athlone, Cape Town</text>
  <text x="600" y="485" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#e3242b">083 696 7278</text>
  <text x="600" y="570" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#555" letter-spacing="4">MOTOR SPARES · REPAIRS · DELIVERY</text>
</svg>`);
await sharp(og).jpeg({quality: 88}).toFile(path.join(OUT, 'og-image.jpg'));
console.log('og-image');
