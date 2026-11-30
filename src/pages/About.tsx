import type {CSSProperties} from 'react';
import {business, link, promises} from '../content';
import {PageHero} from '../components/PageHero';
import {Logo} from '../components/Logo';
import {CtaBand, Heading, TextLink} from '../components/Bits';

/** ⚠️ TODO: add the shop's own story (when it opened, who runs it) once the
    client shares it. Nothing here claims a founding year or history. */
export function About() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'About', href: link('/about/')}]}
        eyebrow={`About ${business.shortName}`}
        lines={[{t: 'Your local'}, {t: 'spares shop', i: true, red: true}, {t: 'in Athlone.', i: true}]}
        body="An independent motor spares and service centre on Belgravia Road, keeping Cape Town’s cars and bakkies on the road with the right parts, honest advice and fast delivery."
        art="body"
      />

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Heading n="01" eyebrow="Who we are" title="Right part." italic="Honest advice." light />
          <div className="space-y-6 text-[18px] text-ink/80" data-reveal>
            <p>
              {business.name} supplies car parts and accessories to drivers, mechanics and bakkie owners from {business.address.street} in {business.address.suburb}. On one counter you’ll find clutch kits, brakes,
              suspension, radiators, batteries, body parts and number plates.
            </p>
            <p>
              Customers tell us what keeps them coming back: knowledgeable staff, straight advice, and a team that will source a part rather than send you away. Pay by EFT and we’ll deliver, or collect in store.
            </p>
            <p>The quickest start is a WhatsApp: send us your make, model and year, and we tell you what we have and what it costs.</p>
            <div className="pt-2">
              <TextLink href={link('/contact/')} light>
                Find us at {business.address.street}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="02" eyebrow="Our promise" title="What we" italic="stand for." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {promises.map((p, i) => (
              <article key={p.k} className="glass rounded-[28px] p-8 md:p-10" data-reveal style={{'--d': i} as CSSProperties}>
                <h3 className="display text-[32px]">
                  {p.k} <span className="it block text-red">{p.v}</span>
                </h3>
                <p className="mt-4 text-white/75">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-char px-5 py-24 md:px-10 md:py-28 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-[auto_1fr]">
          <div className="mx-auto rounded-[28px] bg-white px-8 py-7 md:px-10 md:py-9">
            <Logo className="h-24 w-auto text-ink md:h-28" />
          </div>
          <div data-reveal style={{'--d': 1} as CSSProperties}>
            <p className="label text-red-hi">
              Rated {business.google.rating} on Google by {business.google.reviews} customers
            </p>
            <p className="display mt-4 text-[clamp(28px,3.4vw,52px)]">
              Economic prices, <span className="it text-red">real service.</span>
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Come say" italic="hello." body={`Find us at ${business.address.street}, ${business.address.suburb}. Or WhatsApp ${business.whatsapp.display} and we’ll help you from there.`} />
    </>
  );
}
