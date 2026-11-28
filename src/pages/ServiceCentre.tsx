import type {CSSProperties} from 'react';
import {hoursText, link, services} from '../content';
import {PageHero} from '../components/PageHero';
import {PartArt} from '../components/PartArt';
import {CallButton, CtaBand, Heading, TextLink, WhatsAppButton} from '../components/Bits';

/** Service centre. Lists only services the Google listing and reviews
    support; see `services` in content.ts (⚠️ TODO: confirm with the client). */
export function ServiceCentre() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Service centre', href: link('/service-centre/')}]}
        eyebrow="Service centre · Belgravia, Athlone"
        lines={[{t: 'Real service,'}, {t: 'not just', i: true}, {t: 'a counter.', i: true, red: true}]}
        body="Knowledgeable staff, honest advice and help finding the right part, plus sourcing, delivery, batteries and number plates, all from one shop on Belgravia Road."
        art="search"
      >
        <WhatsAppButton text="Hi Economic Motor Spares, I need help with my car. Vehicle and problem: ">Ask on WhatsApp</WhatsAppButton>
        <CallButton />
      </PageHero>

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="01" eyebrow="Services" title="How we" italic="help." light />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.t} className="overflow-hidden rounded-[28px] bg-white" data-reveal style={{'--d': i % 3} as CSSProperties}>
                <div className="relative aspect-[2/1] bg-paper">
                  <PartArt kind={s.art} label={false} className="absolute inset-0 h-full w-full p-[8%]" />
                </div>
                <div className="p-8">
                  <p className="label text-ink/45">0{i + 1}</p>
                  <h3 className="display mt-4 text-[24px]">{s.t}</h3>
                  <p className="mt-3 text-ink/75">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2">
          <div>
            <Heading n="02" eyebrow="Trading hours" title="When to" italic="find us." />
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10" data-reveal>
              {hoursText.map((h) => {
                const [days, ...rest] = h.split(' ');
                return (
                  <li key={h} className="flex justify-between gap-6 py-4 text-[17px]">
                    <span className="label text-white/60">{days}</span>
                    <span className={rest.join(' ') === 'closed' ? 'text-white/50' : ''}>{rest.join(' ')}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-[15px] text-white/60">On Fridays we close over midday.</p>
          </div>
          <div>
            <Heading n="03" eyebrow="Next steps" title="Tell us" italic="your car." />
            <p className="mt-8 max-w-[520px] text-[17px] text-white/75" data-reveal>
              The quickest way to the right part is a WhatsApp with your make, model, year and engine, or a photo of the old part. We’ll come back with what we have, a price, and when it can be with you.
            </p>
            <div className="mt-8 flex flex-wrap gap-6" data-reveal>
              <TextLink href={link('/parts/')}>Browse parts</TextLink>
              <TextLink href={link('/delivery/')}>Delivery &amp; sourcing</TextLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Car giving trouble?" italic="Talk to us." body="Describe the problem on WhatsApp and we’ll help you work out which part you need." />
    </>
  );
}
