import type {CSSProperties} from 'react';
import {business, delivery, link} from '../content';
import {PageHero} from '../components/PageHero';
import {PartArt} from '../components/PartArt';
import {CallButton, CtaBand, Faq, Heading, WhatsAppButton} from '../components/Bits';
import {Pin} from '../components/Icons';

export const deliveryFaqs = [
  {q: 'Where do you deliver?', a: `Across Cape Town: Athlone and Belgravia, the surrounding suburbs and further afield. Tell us where you are when you order and we’ll confirm.`},
  {q: 'How do I pay for delivery orders?', a: 'Pay by EFT and send us the proof of payment. Once it reflects, we send the part out.'},
  {q: 'Can I collect instead?', a: `Yes. Order on WhatsApp and collect at ${business.address.street}, ${business.address.suburb} during trading hours.`},
  {q: 'Can you deliver to my mechanic?', a: 'Yes. Give us the workshop’s address and contact person and we’ll deliver there.'},
];

export function Delivery() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Delivery', href: link('/delivery/')}]}
        eyebrow="Delivery & sourcing · Cape Town"
        lines={[{t: 'Car parts,'}, {t: 'delivered', i: true, red: true}, {t: 'to your door.', i: true}]}
        body="Order on WhatsApp, pay by EFT and we deliver to your home, work or mechanic anywhere in Cape Town. Or collect in store. Can’t find the part anywhere else? We source it."
        art="van"
      >
        <WhatsAppButton text="Hi Economic Motor Spares, I'd like a part delivered. Vehicle, part and my area: ">Order on WhatsApp</WhatsAppButton>
        <CallButton />
      </PageHero>

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="01" eyebrow="How it works" title="Four steps," italic="no running around." light />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {delivery.steps.map((s, i) => (
              <li key={s.n} className="rounded-[28px] bg-white p-8" data-reveal style={{'--d': i} as CSSProperties}>
                <span className="display text-[48px] text-red" aria-hidden>
                  {s.n}
                </span>
                <h3 className="display mt-6 text-[22px]">{s.t}</h3>
                <p className="mt-3 text-ink/75">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div className="tile mx-auto aspect-[5/4] w-full max-w-[520px] p-8" data-reveal>
            <PartArt kind="search" className="h-full w-full" />
          </div>
          <div>
            <Heading n="02" eyebrow="Part sourcing" title="Not on the shelf?" italic="We find it." />
            <p className="mt-8 max-w-[560px] text-[17px] text-white/75" data-reveal>
              If we don’t stock a part, we don’t send you away. Send the make, model, year and engine, or a photo of the old part, and we track it down, quote you, and deliver it or keep it for collection.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-char px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2">
          <div>
            <Heading n="03" eyebrow="Areas" title="Close to" italic="home." />
            <ul className="mt-10 flex flex-wrap gap-2" data-reveal>
              {business.areaServed.map((a) => (
                <li key={a} className="label flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-white/85">
                  <Pin className="size-3.5 text-red-hi" /> {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-white/60" data-reveal>
              Further away? Ask us; we deliver across Cape Town.
            </p>
          </div>
          <div>
            <Heading n="04" eyebrow="Delivery questions" title="Before you" italic="order." />
            <div className="mt-10">
              <Faq items={deliveryFaqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Need it today?" italic="WhatsApp us." body="Send your vehicle details and the part you need. We’ll confirm price and stock, and when it can reach you." />
    </>
  );
}
