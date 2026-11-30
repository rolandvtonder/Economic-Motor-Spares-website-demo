# Economic Motor Spares & Service Centre (Athlone): website

Seven pre-rendered pages (Home, Parts, Delivery, Specials, Service centre, About and Contact) plus a 404 page.
Built with Vite, React 19, Tailwind v4 and Lenis smooth scroll.

## Commands

```powershell
npm install          # once
npm run dev          # local editing at http://localhost:5173
npm run build        # production build into dist/
npm run preview      # check the built site at http://localhost:4173
npm run images       # rebuild favicon, icons, logo PNG and share image
```

## Before you launch: fill these in

Everything is in **`src/content.ts`**. Lines marked `⚠️ TODO` need your input:

| What | Status |
|---|---|
| **Client** | Economic Motor Spares & Service Centre, 91 Belgravia Rd, Athlone, 7764. The `media/` folder next to this project holds the *Observatory* shop's flyers and logo. That is a different business, and none of its material is used here |
| Address, phones, map pin, hours, rating | ✅ From Google Maps and directories (28 Nov 2026): 083 696 7278 / 021 696 7278; Mon–Thu 9–5, Fri 9–12 & 2:30–5, Sat 9–2:30, Sun closed; 4.0 from 152 reviews. Ask the client to confirm |
| `whatsapp` | ⚠️ Assumed to be 083 696 7278 |
| Logo | ✅ Redrawn from the shop sticker (`src/components/Logo.tsx`, `scripts/images.mjs`). Swap in the original vector file if the client has one |
| Photos | ⚠️ Part drawings (`src/components/PartArt.tsx`) stand in until the client sends real shop photos |
| `SITE_URL` | ⚠️ Placeholder domain |
| `email`, `socials` | ⚠️ None found online; hidden until filled in |
| `repairs`, `services` | ✅ "All types of mechanical repairs" (from the shop sticker). The repair list gives common examples; confirm them with the client |
| `categories[].items`, `makes` | Typical items per category; trim to real stock |
| `deals` | Empty: the Specials page shows "ask us" until real specials are added |

Run `npm run build` again after any change.

## Client demo (GitHub Pages)

Every push to `main` builds the site and publishes it to
**https://rolandvtonder.github.io/Economic-Motor-Spares-website-demo/**
(see `.github/workflows/pages.yml`). The demo is built with `VITE_DEMO=1`, so each page is marked
`noindex`, robots.txt blocks crawlers, and no canonical URL is written. This keeps the preview out of Google,
so it can't compete with the real site later. Build the real site without `VITE_DEMO`.

## Hosting

Upload the **`dist/`** folder to any static host (Netlify, Cloudflare Pages, Vercel or cPanel hosting).
Point the host's "not found" page to `/404.html`.

After launch:
1. Add the site in **Google Search Console** and submit `https://YOUR-DOMAIN/sitemap.xml`.
2. Add the website link to the shop's **Google Business Profile** (Google currently lists no website). Use the same name, address and phone number everywhere: `Economic Motor Spares & Service Centre, 91 Belgravia Road, Athlone, Cape Town, 083 696 7278`.
3. Check the structured data with Google's Rich Results Test.

## SEO built in

- Unique title, meta description and canonical URL on every page
- Open Graph and Twitter share cards (`public/media/og-image.jpg`)
- JSON-LD: `AutoPartsStore` (address, phones, WhatsApp, hours incl. Friday break, area served, catalogue), `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`, `Service` and `Product`/`Offer` for specials
- `sitemap.xml` (with images) and `robots.txt`, generated on build
- Full HTML in every page before JavaScript runs, one H1 per page, alt text on all images, local geo tags
- Mobile-friendly, with no sideways scroll at 390–1920px; reduced-motion users get a static layout

## Swapping in real photos or video

The hero "film" is the CSS chequered track in `src/components/Scene.tsx`. You can replace it with a `<video>` of the shop without changing anything else.
Real photos of the shop front, counter and stock would be the biggest upgrade over the part drawings.
