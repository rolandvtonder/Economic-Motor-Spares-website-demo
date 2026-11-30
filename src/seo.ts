/**
 * Everything search engines and social apps read from <head>: title,
 * description, canonical, Open Graph / Twitter cards, local geo tags and one
 * JSON-LD @graph per page (business, website, web page, breadcrumbs, FAQs,
 * services and offers). Written into each prerendered HTML file at build
 * time by scripts/prerender.mjs, so it is there before any JavaScript runs.
 */
import {SITE_URL, addressLine, business, categories, deals, faqs, repairs, services} from './content';
import {deliveryFaqs} from './pages/Delivery';
import type {Route} from './routes';
import {routes} from './routes';

const abs = (p: string) => `${SITE_URL}${p}`;
const img = (f: string) => abs(`/media/${f}`);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const price = (s: string) => s.replace(/[^\d]/g, '') + '.00';

const BIZ = `${SITE_URL}/#business`;
const SITE = `${SITE_URL}/#website`;

const DAY_URL = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
} as const;

/** One OpeningHoursSpecification per distinct time span, grouping the days
    that share it (so Friday's midday break becomes two entries). */
function openingHours() {
  const bySpan = new Map<string, string[]>();
  (Object.keys(DAY_URL) as (keyof typeof DAY_URL)[]).forEach((d) =>
    business.hours[d].forEach(([o, c]) => {
      const k = `${o}-${c}`;
      bySpan.set(k, [...(bySpan.get(k) ?? []), `https://schema.org/${DAY_URL[d]}`]);
    }),
  );
  return [...bySpan].map(([k, days]) => {
    const [opens, closes] = k.split('-');
    return {'@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes};
  });
}

function businessNode() {
  const a = business.address;
  const sameAs = [business.socials.facebook, business.socials.instagram].filter(Boolean);
  return {
    '@type': ['AutoPartsStore', 'AutoRepair'],
    '@id': BIZ,
    name: business.name,
    alternateName: business.shortName,
    slogan: business.tagline,
    description:
      'Motor spares and mechanical repairs centre in Belgravia, Athlone, Cape Town: all types of mechanical repairs, plus clutch kits, brakes, suspension, radiators, batteries, body parts, number plates and accessories, with part sourcing and delivery across Cape Town.',
    url: abs('/'),
    logo: {'@type': 'ImageObject', url: img('logo.png'), width: 320, height: 320},
    image: [img('og-image.jpg'), img('logo.png')],
    telephone: business.phone.tel,
    ...(business.email ? {email: business.email} : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: `${a.suburb}, ${a.city}`,
      addressRegion: a.province,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(business.geo ? {geo: {'@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng}} : {}),
    hasMap: business.google.url,
    openingHoursSpecification: openingHours(),
    contactPoint: [
      {'@type': 'ContactPoint', telephone: business.phone.tel, contactType: 'sales', areaServed: 'ZA', availableLanguage: ['en', 'af']},
      {'@type': 'ContactPoint', telephone: business.landline.tel, contactType: 'customer service', areaServed: 'ZA'},
      {'@type': 'ContactPoint', telephone: `+${business.whatsapp.number}`, contactType: 'customer service', name: 'WhatsApp', areaServed: 'ZA'},
    ],
    ...(sameAs.length ? {sameAs} : {}),
    priceRange: 'R',
    currenciesAccepted: 'ZAR',
    paymentAccepted: 'EFT',
    areaServed: [
      {'@type': 'City', name: 'Cape Town'},
      ...business.areaServed.map((n) => ({'@type': 'Place', name: `${n}, Cape Town`})),
    ],
    knowsAbout: ['Mechanical repairs', 'Car repairs', 'Car parts', 'Motor spares', 'Clutch kits', 'Brake parts', 'Car batteries', 'Radiators', 'Number plates', 'Toyota parts'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Motor spares',
      itemListElement: categories.map((c) => ({
        '@type': 'OfferCatalog',
        name: `${c.name} ${c.italic}`,
        url: abs(`/parts/#${c.id}`),
        description: c.body,
      })),
    },
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': SITE,
    url: abs('/'),
    name: business.name,
    alternateName: business.shortName,
    inLanguage: 'en-ZA',
    publisher: {'@id': BIZ},
  };
}

function breadcrumbNode(r: Route) {
  const items = r.path === '/' ? [routes[0]] : [routes[0], r];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(r.path)}#breadcrumb`,
    itemListElement: items.map((x, i) => ({'@type': 'ListItem', position: i + 1, name: x.name, item: abs(x.path)})),
  };
}

function faqNode(r: Route, items: {q: string; a: string}[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(r.path)}#faq`,
    mainEntity: items.map((f) => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
  };
}

function service(name: string, description: string, url: string) {
  return {
    '@type': 'Service',
    name,
    description,
    url,
    provider: {'@id': BIZ},
    areaServed: {'@type': 'City', name: 'Cape Town'},
  };
}

/** Page-specific nodes on top of the shared business / website / page. */
function extras(r: Route): object[] {
  switch (r.path) {
    case '/':
    case '/contact/':
      return [faqNode(r, faqs)];
    case '/delivery/':
      return [
        faqNode(r, deliveryFaqs),
        service('Car parts delivery', 'Car parts delivered to your home, work or mechanic across Cape Town after EFT payment.', abs(r.path)),
        service('Car part sourcing', 'Parts not in stock are sourced on request and delivered or kept for collection.', abs(r.path)),
      ];
    case '/service-centre/':
      return [...repairs, ...services].map((s) => service(s.t, s.d, abs(r.path)));
    case '/parts/':
      return [
        {
          '@type': 'ItemList',
          name: 'Part categories',
          itemListElement: categories.map((c, i) => ({'@type': 'ListItem', position: i + 1, name: `${c.name} ${c.italic}`, url: abs(`/parts/#${c.id}`)})),
        },
      ];
    case '/specials/':
      return deals.length
        ? [
            {
              '@type': 'ItemList',
              name: 'Specials',
              itemListElement: deals.map((d, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'Product',
                  name: d.title,
                  description: d.detail,
                  url: abs(`/specials/#${d.id}`),
                  offers: {'@type': 'Offer', price: price(d.price), priceCurrency: 'ZAR', seller: {'@id': BIZ}, url: abs(`/specials/#${d.id}`)},
                },
              })),
            },
          ]
        : [];
    default:
      return [];
  }
}

export function renderHead(r: Route): string {
  const url = abs(r.path);
  const isPage = r.path !== '/404/';
  // Demo builds (VITE_DEMO=1, e.g. the GitHub Pages preview for the client)
  // must stay out of search results and must not claim the real domain.
  const demo = import.meta.env.VITE_DEMO === '1';
  const ogImage = img('og-image.jpg');

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(),
      websiteNode(),
      {
        '@type': r.path === '/contact/' ? 'ContactPage' : r.path === '/about/' ? 'AboutPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: r.title,
        description: r.description,
        inLanguage: 'en-ZA',
        isPartOf: {'@id': SITE},
        about: {'@id': BIZ},
        primaryImageOfPage: {'@type': 'ImageObject', url: ogImage},
        breadcrumb: {'@id': `${url}#breadcrumb`},
      },
      breadcrumbNode(r),
      ...extras(r),
    ],
  };

  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    isPage && !demo ? `<link rel="canonical" href="${url}" />` : '',
    `<meta name="robots" content="${demo ? 'noindex, nofollow' : isPage ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow'}" />`,
    `<meta name="geo.region" content="ZA-WC" />`,
    `<meta name="geo.placename" content="${esc(`${business.address.suburb}, ${business.address.city}`)}" />`,
    ...(business.geo
      ? [`<meta name="geo.position" content="${business.geo.lat};${business.geo.lng}" />`, `<meta name="ICBM" content="${business.geo.lat}, ${business.geo.lng}" />`]
      : []),
    `<meta property="og:type" content="${r.path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="${esc(business.name)}" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${business.name}, ${addressLine}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="format-detection" content="telephone=yes" />`,
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}
