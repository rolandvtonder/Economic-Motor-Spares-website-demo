import type {CSSProperties} from 'react';
import {deals, link, wa} from '../content';
import {PageHero} from '../components/PageHero';
import {CtaBand, Heading, WhatsAppButton} from '../components/Bits';
import {WhatsApp} from '../components/Icons';

/**
 * Specials. Driven entirely by `deals` in content.ts. While that list is
 * empty the page says so plainly and points to WhatsApp, rather than
 * showing made-up prices. ⚠️ TODO: add the shop's real specials.
 */
export function Specials() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Specials', href: link('/specials/')}]}
        eyebrow="Specials & promotions"
        lines={[{t: 'Deals'}, {t: 'worth the', i: true}, {t: 'drive.', i: true, red: true}]}
        body="Current specials at Economic Motor Spares in Belgravia, Athlone. Stock is limited, so WhatsApp us to reserve yours, then collect or have it delivered."
        art="battery"
      >
        <WhatsAppButton text="Hi Economic Motor Spares, what specials do you have this week?">Ask about this week’s specials</WhatsAppButton>
      </PageHero>

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="01" eyebrow="On special" title="Priced to" italic="move." light />

          {deals.length ? (
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {deals.map((d, i) => (
                <li key={d.id} id={d.id} className="scroll-mt-28" data-reveal style={{'--d': i % 3} as CSSProperties}>
                  <article className="flex h-full flex-col rounded-[28px] bg-white p-7">
                    <h3 className="text-[19px] leading-snug font-semibold">{d.title}</h3>
                    <p className="mt-2 text-[15px] text-ink/70">{d.detail}</p>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                      <p className="display text-[32px] text-red-deep">{d.price}</p>
                      <a
                        href={wa(`Hi Economic Motor Spares, I'd like the ${d.title} at ${d.price}. Is it in stock?`)}
                        target="_blank"
                        rel="noopener"
                        className="label inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-white transition-colors hover:bg-red"
                      >
                        <WhatsApp className="size-4" /> Reserve
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-14 grid items-center gap-10 rounded-[32px] bg-white p-8 md:grid-cols-[1.2fr_1fr] md:p-14" data-reveal>
              <div>
                <h3 className="display text-[clamp(26px,2.6vw,40px)]">
                  Specials change <span className="it text-red-deep">every week.</span>
                </h3>
                <p className="mt-5 max-w-[520px] text-[17px] text-ink/75">
                  Ask us what’s on special right now, from batteries to clutch kits. Send your vehicle details and we’ll tell you the best price we have.
                </p>
                <div className="mt-8">
                  <WhatsAppButton text="Hi Economic Motor Spares, what specials do you have this week? My vehicle is: ">WhatsApp for this week’s specials</WhatsAppButton>
                </div>
              </div>
              <div className="tile aspect-[5/4] bg-paper p-6">
                <div className="absolute inset-0 p-[10%]">
                  <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
                    <rect x="30" y="30" width="140" height="100" rx="14" fill="#e3242b" />
                    <text x="100" y="94" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="34" fontWeight="900" fontStyle="italic" fill="#fff" textLength="104" lengthAdjust="spacingAndGlyphs">
                      DEALS
                    </text>
                    <circle cx="48" cy="48" r="6" fill="#fff" />
                  </svg>
                </div>
              </div>
            </div>
          )}

          <p className="mt-10 text-[14px] text-ink/60">Prices and stock subject to change; please confirm before you travel. E&amp;OE.</p>
        </div>
      </section>

      <CtaBand title="Looking for a deal" italic="on something else?" />
    </>
  );
}
