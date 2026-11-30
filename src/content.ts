/**
 * ALL COPY AND BUSINESS FACTS LIVE HERE.
 *
 * The client is ECONOMIC MOTOR SPARES & SERVICE CENTRE, 91 Belgravia Road,
 * Athlone (not the "Economic Motor Spares & Auto Paints" shop in Observatory,
 * which is a different business: none of its logo, flyers, prices or
 * contact details may be used here).
 *
 *   ✅  found online (Google Maps listing, directories, customer reviews),
 *       researched 28 Nov 2026. Still worth a quick yes from the client.
 *   ⚠️ TODO  placeholder or assumption: confirm with the client before launch.
 *
 * Anything left `null` / empty is hidden on the site and left out of Google's
 * structured data (better than publishing a wrong value).
 */

/** ⚠️ TODO: the real domain once registered. Used for canonical URLs, the
    sitemap and social previews. No trailing slash. */
export const SITE_URL = 'https://www.economicmotorspares.co.za';

type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';

export const business = {
  name: 'Economic Motor Spares & Service Centre', // ✅ Google Maps listing
  shortName: 'Economic Motor Spares',
  tagline: 'Right part. Honest advice. Delivered.',
  /** ✅ Confirmed: on the shop's own sticker, and the Google Maps listing. */
  phone: {display: '083 696 7278', tel: '+27836967278'},
  /** Directory listings (Yellosa, NearFinder) give this landline; it is not on
      the shop's sticker. ⚠️ TODO: confirm it still works. */
  landline: {display: '021 696 7278', tel: '+27216967278'},
  /** ⚠️ TODO: assumed to be the cell number above. Confirm the WhatsApp line. */
  whatsapp: {display: '083 696 7278', number: '27836967278'},
  /** ⚠️ TODO: no public email found online. Hidden while null. */
  email: null as string | null,
  address: {
    street: '91 Belgravia Road', // ✅
    suburb: 'Belgravia, Athlone', // ✅
    city: 'Cape Town', // ✅
    province: 'Western Cape',
    postalCode: '7764', // ✅
    country: 'ZA',
  },
  /** ✅ Map pin from the Google Maps listing. */
  geo: {lat: -33.9689825, lng: 18.5148834} as {lat: number; lng: number} | null,
  /**
   * ✅ Trading hours from the Google Maps listing (matches Waze). Friday
   * closes over midday. An empty array means closed.
   */
  hours: {
    Mo: [['09:00', '17:00']],
    Tu: [['09:00', '17:00']],
    We: [['09:00', '17:00']],
    Th: [['09:00', '17:00']],
    Fr: [['09:00', '12:00'], ['14:30', '17:00']],
    Sa: [['09:00', '14:30']],
    Su: [],
  } as Record<Day, [string, string][]>,
  /** ✅ Google rating (28 Nov 2026). Shown as text with a link, never as
      structured data (Google ignores self-published ratings). Update now and then. */
  google: {
    rating: '4.0',
    reviews: 152,
    url: 'https://www.google.com/maps/search/?api=1&query=Economic+Motor+Spares+%26+Service+Centre%2C+91+Belgravia+Rd%2C+Athlone',
  },
  /** ⚠️ TODO: no Facebook or Instagram page found for the Athlone shop.
      Add the URLs here when the client has them; icons stay hidden until then. */
  socials: {facebook: null as string | null, instagram: null as string | null},
  areaServed: [
    'Athlone', 'Belgravia', 'Rondebosch East', 'Crawford', 'Gatesville', 'Rylands', 'Kewtown',
    'Bridgetown', 'Lansdowne', 'Pinati', 'Hanover Park', 'Manenberg', 'Brooklyn', 'Southern Suburbs',
  ],
};

/** Internal link that respects Vite's `base` (e.g. a GitHub Pages sub-path
    for the demo). Always write site paths as link('/parts/'), never '/parts/'. */
export const link = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const tel = `tel:${business.phone.tel}`;
export const wa = (text?: string) =>
  `https://wa.me/${business.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const mapsUrl = business.google.url;
export const addressLine = `${business.address.street}, ${business.address.suburb}, ${business.address.city}`;
export const socialLinks = (
  [
    ['Facebook', business.socials.facebook],
    ['Instagram', business.socials.instagram],
  ] as const
).filter((s): s is readonly ['Facebook' | 'Instagram', string] => Boolean(s[1]));

/* Trading hours as readable lines: consecutive days with the same hours are
   grouped, e.g. "Mon–Thu 09:00–17:00 · Fri 09:00–12:00 & 14:30–17:00". */
const DAYS: Day[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const DAY: Record<Day, string> = {Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun'};
const spans = (d: Day) => business.hours[d].map(([a, b]) => `${a}–${b}`).join(' & ') || 'closed';
export const hoursText: string[] = [];
for (let i = 0; i < DAYS.length; ) {
  let j = i;
  while (j + 1 < DAYS.length && spans(DAYS[j + 1]) === spans(DAYS[i])) j++;
  hoursText.push(`${i === j ? DAY[DAYS[i]] : `${DAY[DAYS[i]]}–${DAY[DAYS[j]]}`} ${spans(DAYS[i])}`);
  i = j + 1;
}

/** The three promises, taken from what customers praise in Google reviews
    ✅ (honest advice, knowledgeable staff, sourcing parts, fast delivery). */
export const promises = [
  {k: 'Honest', v: 'advice', body: 'Knowledgeable staff who tell you straight what your car needs, and what it doesn’t.'},
  {k: 'We’ll', v: 'source it', body: 'Not on the shelf? We track it down for you instead of sending you around town.'},
  {k: 'Fast', v: 'delivery', body: 'Pay by EFT and we deliver across Cape Town, or collect in store on Belgravia Road.'},
];

/** ⚠️ TODO: Toyota is confirmed by reviews; the rest is a typical spread. Edit
    to what the shop really carries. */
export const makes = ['Toyota', 'Volkswagen', 'Nissan', 'Hyundai', 'Ford', 'Opel', 'Chevrolet', 'Mazda', 'Honda', 'Kia', 'Suzuki', 'BMW', 'Mercedes-Benz'];

export type Art = 'clutch' | 'brake' | 'battery' | 'suspension' | 'radiator' | 'filter' | 'body' | 'plate' | 'van' | 'search' | 'wrench';

export type Category = {id: string; name: string; italic: string; art: Art; body: string; items: string[]};

/** Parts catalogue. Categories ✅ from directory listings (car parts &
    accessories, batteries, brakes, suspension, radiators, body parts) and
    reviews (clutch kits, batteries, number plates). Item lists are typical
    lines for each category: ⚠️ TODO trim to what the shop really stocks. */
export const categories: Category[] = [
  {
    id: 'clutch-kits', name: 'Clutch', italic: 'kits', art: 'clutch',
    body: 'Complete clutch kits for Toyota and every other popular make, ready to collect or delivered to you or your mechanic.',
    items: ['3-piece clutch kits', 'Pressure plates & discs', 'Release bearings', 'Clutch cables & cylinders'],
  },
  {
    id: 'brakes', name: 'Brake', italic: 'parts', art: 'brake',
    body: 'Pads, discs and the brake parts that keep you stopping safely, for cars and bakkies.',
    items: ['Brake pads', 'Brake discs', 'Brake shoes', 'Brake fluid & hardware'],
  },
  {
    id: 'suspension', name: 'Suspension', italic: '& steering', art: 'suspension',
    body: 'Shock absorbers, links and bushes to bring back a safe, quiet ride.',
    items: ['Shock absorbers', 'Stabiliser links', 'Control arms & bushes', 'Tie-rod ends'],
  },
  {
    id: 'cooling', name: 'Radiators', italic: '& cooling', art: 'radiator',
    body: 'Radiators and cooling parts to stop overheating before it becomes an expensive repair.',
    items: ['Radiators', 'Water pumps', 'Thermostats', 'Hoses & caps'],
  },
  {
    id: 'batteries', name: 'Car', italic: 'batteries', art: 'battery',
    body: 'Batteries for cars and bakkies in the common sizes. Tell us your vehicle and we’ll match the right one.',
    items: ['Car batteries', 'Bakkie batteries', 'Common sizes in stock', 'Other sizes on request'],
  },
  {
    id: 'service-parts', name: 'Service', italic: 'parts', art: 'filter',
    body: 'The parts for a routine service in one stop: filters, plugs and belts.',
    items: ['Oil, air & fuel filters', 'Spark plugs', 'Belts', 'Wiper blades'],
  },
  {
    id: 'body-parts', name: 'Body', italic: 'parts', art: 'body',
    body: 'Replacement body parts to put your car back to how it was, sourced for your make and model.',
    items: ['Lights & lenses', 'Mirrors', 'Bumpers & panels', 'Grilles & trim'],
  },
  {
    id: 'accessories', name: 'Plates &', italic: 'accessories', art: 'plate',
    body: 'Number plates and the car accessories that finish the job.',
    items: ['Number plates', 'Car accessories', 'Fluids & oils', 'Bulbs & fuses'],
  },
];

/** Delivery & sourcing ✅: Google lists in-store pickup and delivery;
    reviews describe EFT then fast delivery, and parts sourced on request. */
export const delivery = {
  steps: [
    {n: '01', t: 'Tell us your car', d: 'WhatsApp or call with the make, model, year and engine, or a photo of the old part.'},
    {n: '02', t: 'We find the part', d: 'From stock, or we source it if it’s not on the shelf. You get the price up front.'},
    {n: '03', t: 'Pay by EFT', d: 'Pay by EFT and send proof of payment. We confirm and get it moving.'},
    {n: '04', t: 'Delivered or collected', d: 'We deliver to your home, work or mechanic, or you collect at 91 Belgravia Road.'},
  ],
};

/** Mechanical repairs ✅ "All types of mechanical repairs" (the shop's own
    sticker). The list below gives common examples of that.
    ⚠️ TODO: confirm or trim the examples with the client. */
export const repairs = [
  {t: 'Clutch replacement', d: 'Worn or slipping clutch replaced with a complete clutch kit.'},
  {t: 'Brakes', d: 'Pads, discs, shoes and brake repairs, so you stop safely.'},
  {t: 'Suspension & steering', d: 'Shocks, links, bushes and steering parts repaired or replaced.'},
  {t: 'Engine repairs', d: 'From leaks and belts to bigger engine work, diagnosed and fixed.'},
  {t: 'Cooling system', d: 'Radiators, water pumps, thermostats and hoses, before it overheats.'},
  {t: 'Services', d: 'Oil, filters and plugs, with quality parts from our own counter.'},
];

/** Service centre ✅ mechanical repairs (sticker), plus what reviews and the
    Google listing support. */
export const services = [
  {t: 'Mechanical repairs', d: 'All types of mechanical repairs, done with parts from our own counter.', art: 'wrench' as Art},
  {t: 'Finding & sourcing parts', d: 'Tell us your make, model and year, or bring the old part. Not in stock? We track it down.', art: 'search' as Art},
  {t: 'Delivery', d: 'Pay by EFT and we deliver across Cape Town.', art: 'van' as Art},
  {t: 'In-store pickup', d: 'Order ahead on WhatsApp and collect on Belgravia Road.', art: 'filter' as Art},
  {t: 'Batteries', d: 'The right battery for your car or bakkie, matched to your vehicle.', art: 'battery' as Art},
  {t: 'Number plates', d: 'Number plates for your vehicle. Ask us what to bring.', art: 'plate' as Art},
];

export type Deal = {id: string; title: string; detail: string; price: string};

/** ⚠️ TODO: no current specials are known for the Athlone shop. Add them here
    (the Specials page shows an "ask us" message while this is empty). */
export const deals: Deal[] = [];

export const faqs = [
  {q: 'Where is Economic Motor Spares?', a: `We’re at ${addressLine}, a short drive from Rondebosch East, Crawford, Gatesville, Rylands, Lansdowne and Bridgetown.`},
  {q: 'How do I check if you have my part?', a: `WhatsApp ${business.whatsapp.display} with your make, model, year and engine (or a photo of the old part) and we’ll confirm stock and price. You can also call ${business.phone.display} or ${business.landline.display}.`},
  {q: 'Do you deliver?', a: 'Yes. Pay by EFT and we deliver across Cape Town to your home, work or mechanic. You can also collect in store.'},
  {q: 'What if you don’t have the part in stock?', a: 'Ask us anyway. We source parts we don’t carry so you don’t have to phone around.'},
  {q: 'What are your trading hours?', a: `${hoursText.join(', ')}. On Fridays we close over midday.`},
  {q: 'Do you do mechanical repairs?', a: 'Yes, all types of mechanical repairs, from clutches and brakes to suspension, cooling and engine work. WhatsApp us your vehicle and the problem to book it in.'},
  {q: 'Do you do number plates?', a: 'Yes. Ask us when you visit or WhatsApp us first.'},
];

/** Menu order = page order; numbers 01–07 are drawn from this. */
export const nav = [
  {label: 'Home', href: link('/')},
  {label: 'Parts', href: link('/parts/')},
  {label: 'Delivery', href: link('/delivery/')},
  {label: 'Specials', href: link('/specials/')},
  {label: 'Service centre', href: link('/service-centre/')},
  {label: 'About', href: link('/about/')},
  {label: 'Contact', href: link('/contact/')},
];
