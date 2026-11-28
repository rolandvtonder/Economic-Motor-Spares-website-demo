import {addressLine, business, hoursText, mapsUrl, nav, socialLinks, tel, wa} from '../content';
import {LogoMark} from './Logo';
import {Clock, Facebook, Instagram, Mail, Phone, Pin, WhatsApp} from './Icons';


/*
  Footer, structured after the Marlin reference: a CTA band across the top
  (call / WhatsApp instead of a newsletter), a rule, the brand column with the
  full name-address-phone block that local search reads, the link columns,
  a legal bar, and the oversized wordmark fading into the panel.
*/
const COLUMNS = [
  {head: 'Shop', links: nav.slice(1, 4)},
  {head: 'Company', links: [nav[4], nav[5], nav[6]]},
];

export function Footer() {
  return (
    <footer className="relative z-[1] bg-[#0c0c0e] px-3 pt-3 pb-3 md:px-6 md:pt-6">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,#1c1c1f_0%,#121214_100%)] px-6 pt-12 pb-2 md:px-14 md:pt-14">
        {/* ---- CTA band ---- */}
        <div className="flex flex-wrap items-start gap-10">
          <div className="min-w-0 flex-[1_1_420px]">
            <span className="label inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-white/80">
              <span className="size-1.5 rounded-full bg-red" aria-hidden />
              {business.address.suburb}, {business.address.city}
            </span>
            <h2 className="display mt-5 text-[clamp(30px,3.2vw,44px)]">
              Need a part? <span className="it red">Drive in today.</span>
            </h2>
            <p className="mt-4 max-w-[440px] text-[15px] text-white/65">
              Send your make, model and year on WhatsApp and we’ll confirm stock and price before you make the trip.
            </p>
          </div>
          <div className="flex flex-[0_1_380px] flex-col gap-3">
            <a href={wa('Hi Economic Motor Spares, I need a quote for a part.')} target="_blank" rel="noopener" className="label flex h-14 items-center justify-center gap-3 rounded-2xl bg-red text-white transition-colors hover:bg-red-deep">
              <WhatsApp /> WhatsApp {business.whatsapp.display}
            </a>
            <a href={tel} className="label flex h-14 items-center justify-center gap-3 rounded-2xl border border-white/20 text-white transition-colors hover:border-white/50">
              <Phone /> Call {business.phone.display}
            </a>
          </div>
        </div>

        <div className="checker-rule my-11 opacity-15" aria-hidden />

        {/* ---- brand + link columns ---- */}
        <div className="flex flex-wrap gap-12">
          <div className="min-w-0 flex-[1_1_340px]">
            <div className="flex items-center gap-3">
              <LogoMark className="size-13" />
              <div className="leading-none">
                <p className="display text-[20px] italic">Economic</p>
                <p className="label mt-1 text-[10px] text-white/70">Motor spares &amp; service centre</p>
              </div>
            </div>
            <address className="mt-6 space-y-2.5 text-[14.5px] not-italic text-white/70">
              <a href={mapsUrl} target="_blank" rel="noopener" className="flex gap-3 hover:text-white">
                <Pin className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                {addressLine}, {business.address.postalCode}
              </a>
              <a href={tel} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                {business.phone.display}
              </a>
              <a href={`tel:${business.landline.tel}`} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                {business.landline.display}
              </a>
              <a href={wa()} target="_blank" rel="noopener" className="flex gap-3 hover:text-white">
                <WhatsApp className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                {business.whatsapp.display}
              </a>
              {business.email && (
                <a href={`mailto:${business.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                  {business.email}
                </a>
              )}
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-[18px] shrink-0 text-red-hi" />
                {hoursText.length ? hoursText.join(' · ') : 'Call for trading hours'}
              </p>
            </address>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.head} aria-label={col.head} className="flex-[0_1_160px]">
              <p className="label mb-4 text-white/50">{col.head}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[15px] leading-[2.1] text-white/80 hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {socialLinks.length > 0 && (
            <div className="flex-[0_1_160px]">
              <p className="label mb-4 text-white/50">Follow</p>
              <div className="flex gap-2">
                {socialLinks.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener" aria-label={`${business.shortName} on ${name}`} className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 hover:border-white/50 hover:text-white">
                    {name === 'Facebook' ? <Facebook /> : <Instagram />}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ---- legal bar ---- */}
        <div className="mt-11 flex flex-wrap justify-between gap-4 border-t border-white/10 py-5 text-[13px] text-white/55">
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <span>Prices and stock subject to change. E&amp;OE.</span>
        </div>

        {/* ---- the wordmark, fading into the panel ---- */}
        <p
          aria-hidden
          className="display -mb-[0.12em] select-none text-center text-[clamp(52px,12.6vw,190px)] italic leading-[1.02] tracking-[-0.03em] wordmark"
        >
          Economic
        </p>
      </div>
    </footer>
  );
}
