import {categories, link, makes, wa} from '../content';
import {PageHero} from '../components/PageHero';
import {PartArt} from '../components/PartArt';
import {CallButton, CtaBand, Heading, TextLink, WhatsAppButton} from '../components/Bits';
import {Check, WhatsApp} from '../components/Icons';

export function Parts() {
  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Parts', href: link('/parts/')}]}
        eyebrow="Motor spares · Belgravia, Athlone"
        lines={[{t: 'Car parts,'}, {t: 'found', i: true}, {t: 'first time.', i: true, red: true}]}
        body="Clutch kits, brakes, suspension, radiators, batteries, body parts, number plates and accessories for Toyota and every other popular make. Anything we don’t stock, we source."
        art="clutch"
      >
        <WhatsAppButton text="Hi Economic Motor Spares, I'm looking for a part. Make / model / year / engine:">Check stock on WhatsApp</WhatsAppButton>
        <CallButton />
      </PageHero>

      {/* Category index */}
      <nav aria-label="Part categories" className="sticky top-[92px] z-40 hidden border-b border-white/10 bg-ink/85 backdrop-blur-md lg:block">
        <ul className="mx-auto flex max-w-[1500px] gap-2 overflow-x-auto px-10 py-3 xl:px-14">
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="label block whitespace-nowrap rounded-full px-4 py-2.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                {c.name} {c.italic}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <Heading n="01" eyebrow="What we stock" title="Eight departments," italic="one counter." light />
          <div className="mt-16 space-y-6">
            {categories.map((c, i) => (
              <article
                key={c.id}
                id={c.id}
                className="grid scroll-mt-40 items-center gap-8 overflow-hidden rounded-[32px] bg-white p-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-10"
                data-reveal
              >
                <div className={`tile aspect-[4/3] bg-paper ${i % 2 ? 'md:order-2' : ''}`}>
                  <PartArt kind={c.art} className="absolute inset-0 h-full w-full p-[10%]" />
                </div>
                <div>
                  <p className="label text-ink/45">0{i + 1}</p>
                  <h2 className="display mt-3 text-[clamp(32px,3.6vw,56px)]">
                    {c.name} <span className="it text-red-deep">{c.italic}</span>
                  </h2>
                  <p className="mt-5 max-w-[560px] text-[17px] text-ink/75">{c.body}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {c.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-[15px] font-medium">
                        <Check className="size-4 shrink-0 text-red-deep" /> {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={wa(`Hi Economic Motor Spares, I'm looking for ${c.name.toLowerCase()} ${c.italic} for my (make / model / year): `)}
                    target="_blank"
                    rel="noopener"
                    className="label mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-white transition-colors hover:bg-red"
                  >
                    <WhatsApp className="size-4" /> Ask for a price
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2">
          <div>
            <Heading n="02" eyebrow="Makes we cover" title="Toyota and" italic="every popular make." />
            <ul className="mt-10 flex flex-wrap gap-2" data-reveal>
              {makes.map((m) => (
                <li key={m} className="label rounded-full border border-white/20 px-4 py-2.5 text-white/85">
                  {m}
                </li>
              ))}
              <li className="label rounded-full bg-red px-4 py-2.5 text-white">Bakkies &amp; LDVs</li>
            </ul>
          </div>
          <div>
            <Heading n="03" eyebrow="Not on the shelf?" title="We’ll" italic="source it." />
            <p className="mt-8 max-w-[520px] text-[17px] text-white/75" data-reveal>
              Save yourself the phone calls around town. Send your make, model, year and engine, or a photo of the old part, and we track it down, then deliver it or keep it for you to collect.
            </p>
            <div className="mt-8" data-reveal>
              <TextLink href={link('/delivery/')}>How delivery &amp; sourcing work</TextLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
