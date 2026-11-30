import type {CSSProperties} from 'react';
import {hoursText, link, repairs, services} from '../content';
import {PageHero} from '../components/PageHero';
import {PartArt} from '../components/PartArt';
import {CallButton, CtaBand, Heading, TextLink, WhatsAppButton} from '../components/Bits';
import {Check} from '../components/Icons';

/** Service centre: "All types of mechanical repairs" (the shop's sticker)
    plus the counter services; see `repairs` and `services` in content.ts. */
export function ServiceCentre() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Service centre', href: link('/service-centre/')}]}
        eyebrow="Mechanical repairs · Belgravia, Athlone"
        lines={[{t: 'Mechanical'}, {t: 'repairs,', i: true, red: true}, {t: 'all types.', i: true}]}
        body="Parts and repairs under one roof. Our service centre handles all types of mechanical repairs, using parts from our own counter, with honest advice on what your car really needs."
        art="wrench"
      >
        <WhatsAppButton text="Hi Economic Motor Spares, I'd like to book a repair. Vehicle and problem: ">Book a repair</WhatsAppButton>
        <CallButton />
      </PageHero>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Heading n="01" eyebrow="Mechanical repairs" title="Parts and repairs," italic="one roof." />
            <p className="mt-8 max-w-[480px] text-[17px] text-white/75" data-reveal>
              No running between a spares shop and a workshop. We supply the part and do the job, from a worn clutch to engine trouble. Tell us what’s wrong and we’ll take it from there.
            </p>
            <div className="mt-8" data-reveal>
              <WhatsAppButton text="Hi Economic Motor Spares, I'd like a quote for a repair. Vehicle and problem: ">Get a repair quote</WhatsAppButton>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2">
            {repairs.map((r, i) => (
              <li key={r.t} className="bg-ink p-7" data-reveal style={{'--d': i % 2} as CSSProperties}>
                <h3 className="display flex items-center gap-3 text-[20px]">
                  <Check className="size-5 shrink-0 text-red-hi" /> {r.t}
                </h3>
                <p className="mt-3 text-[15px] text-white/70">{r.d}</p>
              </li>
            ))}
            <li className="bg-red p-7 sm:col-span-2" data-reveal>
              <p className="display text-[20px]">
                And all other <span className="it">mechanical repairs.</span>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="02" eyebrow="Services" title="How we" italic="help." light />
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
            <Heading n="03" eyebrow="Trading hours" title="When to" italic="find us." />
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
            <Heading n="04" eyebrow="Next steps" title="Tell us" italic="your car." />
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

      <CtaBand title="Car giving trouble?" italic="Bring it in." body="Describe the problem on WhatsApp and we’ll tell you what it needs, what it costs, and when we can do it." />
    </>
  );
}
