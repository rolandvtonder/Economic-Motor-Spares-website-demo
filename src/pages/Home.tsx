import {useEffect, useRef, type CSSProperties} from 'react';
import {addressLine, business, categories, deals, hoursText, link, makes, mapsUrl, promises, tel, wa} from '../content';
import {lerp, pinProgress, ramp, span} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {Scene} from '../components/Scene';
import {PanelCar, PartArt} from '../components/PartArt';
import {CallButton, Faq, Heading, TextLink, WhatsAppButton} from '../components/Bits';
import {ArrowUpRight, Check, Clock, Phone, Pin, WhatsApp} from '../components/Icons';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Must match the pinned-stage media query in index.css. */
const PIN_QUERY = '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)';

/*
  The scroll timeline for the pinned stage, as fractions of the stage's
  scroll range (420vh tall, so 320vh of travel). Three groups ride up as a
  filmstrip at different rates — they never move as one block:

      0.00 – 0.14   hero holds; its words have already cascaded in on load
      0.12 – 0.36   hero lifts away (1.1 vh), the parts tiles rise in (1.0 vh)
                    each tile on its own delay and depth
      0.36 – 0.60   parts hold
      0.60 – 0.82   the red delivery slab wipes up over everything
      0.82 – 1.00   delivery holds, then the page scrolls on
*/
const T = {
  heroOut: [0.12, 0.34],
  partsIn: [0.14, 0.38],
  partsOut: [0.6, 0.8],
  slabIn: [0.6, 0.82],
} as const;

const TILES = ['clutch-kits', 'brakes', 'batteries', 'suspension'].map((id) => categories.find((c) => c.id === id)!);

export function Home() {
  const wrap = useRef<HTMLDivElement>(null);
  const g1 = useRef<HTMLDivElement>(null);
  const g1card = useRef<HTMLDivElement>(null);
  const g2 = useRef<HTMLDivElement>(null);
  const g2title = useRef<HTMLDivElement>(null);
  const g3 = useRef<HTMLDivElement>(null);
  const g3art = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);
  const scrimA = useRef<HTMLDivElement>(null);
  const scrimB = useRef<HTMLDivElement>(null);
  const rail = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    let pinned = mq.matches;
    const clear = () => {
      [g1, g1card, g2, g2title, g3, g3art, scrimA, scrimB].forEach((r) => r.current?.removeAttribute('style'));
      tiles.current.forEach((t) => t?.removeAttribute('style'));
    };
    const onChange = () => {
      pinned = mq.matches;
      if (!pinned) clear();
    };
    mq.addEventListener('change', onChange);

    const off = onFrame(() => {
      if (!pinned || !wrap.current) return;
      const {p, vh} = pinProgress(wrap.current);

      const out1 = ramp(p, ...T.heroOut);
      g1.current!.style.transform = `translate3d(0, ${(-out1 * vh * 1.1).toFixed(1)}px, 0)`;
      g1.current!.style.opacity = (1 - ramp(p, 0.2, 0.34)).toFixed(3);
      // the glass card lags the headline: a slower layer of the filmstrip
      g1card.current!.style.transform = `translate3d(0, ${(out1 * vh * 0.35).toFixed(1)}px, 0)`;

      const in2 = ramp(p, ...T.partsIn);
      const out2 = ramp(p, ...T.partsOut);
      g2.current!.style.transform = `translate3d(0, ${((1 - in2) * vh - out2 * vh * 1.15).toFixed(1)}px, 0)`;
      g2title.current!.style.transform = `translate3d(0, ${((1 - span(p, 0.2, 0.42)) * 120).toFixed(1)}px, 0)`;
      g2title.current!.style.opacity = span(p, 0.2, 0.42).toFixed(3);
      tiles.current.forEach((t, i) => {
        if (!t) return;
        const depth = [0.55, 0.9, 0.75, 1.1][i];
        const arrive = span(p, T.partsIn[0] + i * 0.02, T.partsIn[1] + i * 0.02);
        t.style.transform = `translate3d(0, ${((1 - arrive) * vh * depth * 0.6 - out2 * vh * depth * 0.3).toFixed(1)}px, 0) rotate(${((1 - arrive) * (i % 2 ? 6 : -6)).toFixed(2)}deg)`;
        t.style.opacity = arrive.toFixed(3);
      });

      const in3 = ramp(p, ...T.slabIn);
      g3.current!.style.transform = `translate3d(0, ${((1 - in3) * vh).toFixed(1)}px, 0)`;
      g3art.current!.style.transform = `translate3d(${((1 - span(p, 0.66, 0.9)) * -220).toFixed(1)}px, 0, 0) rotate(${lerp(-4, 0, span(p, 0.66, 0.9)).toFixed(2)}deg)`;

      scrimA.current!.style.opacity = (1 - ramp(p, 0.14, 0.3)).toFixed(3);
      scrimB.current!.style.opacity = (ramp(p, 0.16, 0.32) * (1 - ramp(p, 0.62, 0.78))).toFixed(3);

      const active = p < 0.3 ? 0 : p < 0.7 ? 1 : 2;
      rail.current.forEach((li, i) => {
        if (!li) return;
        li.dataset.on = String(i === active);
        // on the red slab the red marker would vanish: switch to white
        li.style.color = active === 2 ? (i === active ? '#fff' : 'rgb(255 255 255 / 0.55)') : '';
      });
    });

    return () => {
      off();
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <>
      {/* ================= THE STAGE ================= */}
      <div ref={wrap} className="stage-wrap">
        <div className="stage">
          <div className="pin-only absolute inset-0">
            <Scene />
          </div>
          <div ref={scrimA} className="pin-only pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(8_8_10/0.82)_0%,rgb(8_8_10/0.45)_38%,transparent_66%)]" aria-hidden />
          <div ref={scrimB} className="pin-only pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_70%,rgb(8_8_10/0.9)_0%,rgb(8_8_10/0.5)_60%,transparent_100%)] opacity-0" aria-hidden />

          {/* index rail */}
          <ol className="pin-only absolute top-1/2 right-6 z-[3] -translate-y-1/2 space-y-4 xl:right-10" aria-hidden>
            {['Welcome', 'Parts', 'Delivery'].map((t, i) => (
              <li
                key={t}
                ref={(el) => {
                  rail.current[i] = el;
                }}
                data-on={i === 0}
                className="label flex items-center justify-end gap-3 text-white/40 transition-colors duration-500 data-[on=true]:text-red-hi"
              >
                <span className="hidden text-[10px] xl:inline">{t}</span>
                <span className="text-[15px]">0{i + 1}</span>
              </li>
            ))}
          </ol>

          {/* ----- GROUP 1: the hero ----- */}
          <div ref={g1} data-g="1" className="stage-group relative z-[2] min-h-[100svh] overflow-hidden">
            <div className="flow-only absolute inset-0">
              <Scene />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_8_10/0.75),transparent_80%)]" />
            </div>
            <div className="relative mx-auto grid h-full min-h-[100svh] max-w-[1500px] content-center items-end gap-x-10 gap-y-10 px-5 pt-28 pb-24 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:pt-24 lg:pb-10 xl:px-14">
              <h1 className="lg:col-span-2">
                <span className="label fade-in mb-6 flex items-center gap-3 text-red-hi" style={v({'--i': 0})}>
                  <span className="h-px w-8 bg-current" aria-hidden />
                  Motor spares &amp; mechanical repairs · {business.address.suburb}, {business.address.city}{' '}
                </span>
                <span className="display block text-[clamp(46px,min(7vw,10.5vh),128px)] drop-shadow-[0_4px_30px_rgb(0_0_0/0.4)] lg:whitespace-nowrap">
                  <span className="rise pl-[1.2em] max-sm:pl-0" style={v({'--i': 0})}>
                    <span>Right part.</span>{' '}
                  </span>
                  <span className="rise" style={v({'--i': 1})}>
                    <span className="it text-red">Honest advice.</span>{' '}
                  </span>
                  <span className="rise" style={v({'--i': 2})}>
                    <span className="it">Delivered.</span>
                  </span>
                </span>
              </h1>
              <div>
                <p className="lede fade-in max-w-[500px] text-white/85 lg:ml-[clamp(0px,9vw,150px)]" style={v({'--i': 3})}>
                  Car parts and all types of mechanical repairs for Toyota and every other popular make, with straight advice from people who know cars. Collect on Belgravia Road or have it delivered.
                </p>
                <div className="fade-in mt-8 flex flex-wrap gap-3 lg:ml-[clamp(0px,9vw,150px)]" style={v({'--i': 4})}>
                  <WhatsAppButton />
                  <CallButton />
                </div>
              </div>

              {/* the telemetry card, recast as the shop's three promises */}
              <div ref={g1card} className="fade-in" style={v({'--i': 5})}>
                <div className="glass ml-auto max-w-[460px] rounded-[40px] p-8 md:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <p className="text-[18px] leading-snug text-white/90">
                      Tell us your car.
                      <br />
                      <span className="text-white/60">We find the part.</span>
                    </p>
                    <a
                      href={wa('Hi Economic Motor Spares, I need a part for my car. Make / model / year:')}
                      target="_blank"
                      rel="noopener"
                      aria-label="WhatsApp us your car details"
                      className="grid size-14 shrink-0 place-items-center rounded-full bg-red text-white transition-colors hover:bg-red-deep"
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                  <div className="mt-7 h-[5px] overflow-hidden rounded-full bg-white/15" aria-hidden>
                    <div className="track-fill h-full rounded-full bg-red shadow-[0_0_14px_var(--color-red)]" />
                  </div>
                  <p className="label mt-3 text-[10px] text-white/50">
                    Rated {business.google.rating} on Google · {business.google.reviews} reviews
                  </p>
                  <div className="mt-6 grid grid-cols-3 border-t border-white/15 pt-6">
                    {promises.map((pr, i) => (
                      <div key={pr.k} className={i ? 'border-l border-white/15 pl-4' : ''}>
                        <p className="display text-[17px]">{pr.k}</p>
                        <p className="mt-1.5 text-[12px] leading-snug text-white/60">{pr.v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ----- GROUP 2: parts tiles ride in over the track ----- */}
          <div ref={g2} data-g="2" className="stage-group z-[2] bg-ink">
            <div className="mx-auto grid h-full max-w-[1500px] items-center gap-8 px-5 py-20 md:px-10 lg:grid-cols-[1fr_1.15fr_1fr] lg:py-0 xl:px-14">
              <div className="grid grid-cols-2 gap-4 lg:order-1 lg:grid-cols-1 lg:gap-6">
                {TILES.slice(0, 2).map((c, i) => (
                  <PartTile key={c.id} c={c} i={i} refCb={(el) => (tiles.current[i] = el)} className={i === 1 ? 'lg:ml-[24%]' : ''} />
                ))}
              </div>
              <div ref={g2title} className="text-center max-lg:order-first lg:order-2 lg:self-end lg:pb-[12vh]">
                <p className="label mb-4 text-red-hi">02 · Motor spares</p>
                <h2 className="display text-[clamp(36px,4vw,66px)]">
                  Found <span className="it text-red">first time.</span>
                </h2>
                <p className="mx-auto mt-5 max-w-[460px] text-[17px] text-white/80">
                  Clutch kits, brakes, suspension, radiators, batteries, body parts and accessories. If it’s not on the shelf, we’ll source it.
                </p>
                <div className="mt-7">
                  <TextLink href={link('/parts/')}>Browse all parts</TextLink>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:order-3 lg:grid-cols-1 lg:gap-6">
                {TILES.slice(2).map((c, i) => (
                  <PartTile key={c.id} c={c} i={i + 2} refCb={(el) => (tiles.current[i + 2] = el)} className={i === 0 ? 'lg:ml-[-24%]' : ''} />
                ))}
              </div>
            </div>
          </div>

          {/* ----- GROUP 3: the red delivery slab wipes up ----- */}
          <div ref={g3} data-g="3" className="stage-group z-[2] overflow-hidden bg-red">
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 w-2/3 opacity-[0.12] [background:repeating-conic-gradient(#fff_0_25%,transparent_0_50%)_0_0/64px_64px] [mask-image:linear-gradient(90deg,transparent,#000_70%)]"
            />
            <div className="relative mx-auto grid h-full max-w-[1500px] items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:py-0 xl:px-14">
              <div>
                <p className="label mb-4 text-white/85">03 · Delivery &amp; sourcing</p>
                <h2 className="display text-[clamp(40px,5.6vw,96px)]">
                  Pay by EFT.
                  <br />
                  <span className="it">We deliver.</span>
                  <br />
                  <span className="text-ink">Or collect.</span>
                </h2>
                <p className="mt-6 max-w-[480px] text-[17px] text-white/95">
                  Order on WhatsApp, pay by EFT and we bring the part to your home, work or mechanic. Can’t find it anywhere? We source it for you.
                </p>
                <ul className="mt-6 grid max-w-[520px] gap-2 sm:grid-cols-3">
                  {['Delivery across Cape Town', 'In-store pickup', 'Parts sourced for you'].map((t) => (
                    <li key={t} className="flex items-center gap-2 text-[14px] font-semibold">
                      <Check className="size-4 shrink-0" /> {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <a href={link('/delivery/')} className="label inline-flex h-13 items-center gap-3 rounded-full bg-ink px-7 text-white transition-colors hover:bg-graphite">
                    How delivery works <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
              <div ref={g3art} className="relative mx-auto w-full max-w-[480px] lg:mr-20">
                <div className="tile aspect-[5/4] p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
                  <PartArt kind="van" className="h-full w-full" />
                </div>
                <div className="tile absolute -bottom-[8%] -left-[6%] w-[44%] rotate-[-4deg] p-4 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
                  <PartArt kind="search" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= THREE PANELS, ONE PICTURE ================= */}
      <Panels />

      {/* ================= PROMISES ================= */}
      <section className="bg-paper px-5 py-24 text-ink md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading n="04" eyebrow="Why Economic" title="What customers" italic="come back for." light />
            <a
              href={business.google.url}
              target="_blank"
              rel="noopener"
              className="group flex items-center gap-4 rounded-full bg-white py-3 pr-6 pl-3 transition-shadow hover:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)]"
              data-reveal
            >
              <span className="display grid size-14 place-items-center rounded-full bg-red text-[20px] text-white">{business.google.rating}</span>
              <span className="text-[15px] leading-snug">
                <span className="block font-semibold">Rated {business.google.rating} out of 5 on Google</span>
                <span className="text-ink/70">by {business.google.reviews} customers · read the reviews</span>
              </span>
            </a>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/10 md:grid-cols-3">
            {promises.map((pr, i) => (
              <article key={pr.k} className="bg-paper p-8 md:p-10" data-reveal style={v({'--d': i})}>
                <span className="grid size-12 place-items-center rounded-full bg-red text-white">
                  <Check />
                </span>
                <h3 className="display mt-8 text-[30px]">
                  {pr.k} <span className="it block text-red-deep">{pr.v}</span>
                </h3>
                <p className="mt-4 text-[16px] text-ink/75">{pr.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MAKES, moving with the scroll ================= */}
      <MakeStrip />

      {/* ================= SPECIALS TEASER (only when there are specials) ================= */}
      {deals.length > 0 && (
        <section className="bg-char px-5 py-24 md:px-10 md:py-32 xl:px-14">
          <div className="mx-auto max-w-[1500px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Heading n="05" eyebrow="On special" title="Deals at" italic="the counter." />
              <div data-reveal>
                <TextLink href={link('/specials/')}>All specials</TextLink>
              </div>
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {deals.slice(0, 4).map((d, i) => (
                <li key={d.id} data-reveal style={v({'--d': i})}>
                  <a href={link(`/specials/#${d.id}`)} className="flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-graphite p-6 transition-colors hover:border-white/35">
                    <h3 className="text-[16px] leading-snug font-semibold">{d.title}</h3>
                    <p className="display mt-6 text-[26px] text-red-hi">{d.price}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ================= FAQ + VISIT ================= */}
      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Heading n={deals.length ? '06' : '05'} eyebrow="Questions" title="Good to" italic="know." />
            <div className="mt-10">
              <Faq />
            </div>
          </div>
          <aside className="glass h-fit rounded-[32px] p-8 md:p-10" data-reveal aria-labelledby="visit-h">
            <h2 id="visit-h" className="display text-[30px]">
              Visit <span className="it text-red">us</span>
            </h2>
            <ul className="mt-7 space-y-5 text-[16px]">
              <li className="flex gap-4">
                <Pin className="mt-1 shrink-0 text-red-hi" />
                <a href={mapsUrl} target="_blank" rel="noopener" className="hover:text-red-hi">
                  {addressLine}
                  <span className="label mt-1 block text-white/55">Get directions</span>
                </a>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-red-hi" />
                <span>
                  <a href={tel} className="hover:text-red-hi">
                    {business.phone.display}
                  </a>
                  <br />
                  <a href={`tel:${business.landline.tel}`} className="hover:text-red-hi">
                    {business.landline.display}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <WhatsApp className="mt-1 shrink-0 text-red-hi" />
                <a href={wa()} target="_blank" rel="noopener" className="hover:text-red-hi">
                  WhatsApp {business.whatsapp.display}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-red-hi" />
                <span>
                  {hoursText.map((h) => (
                    <span key={h} className="block">
                      {h}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <a href={link('/contact/')} className="label mt-8 flex h-13 items-center justify-center gap-2 rounded-full bg-white text-ink transition-colors hover:bg-paper">
              Contact &amp; map <ArrowUpRight className="size-4" />
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

function PartTile({
  c,
  i,
  refCb,
  className = '',
}: {
  c: (typeof categories)[number];
  i: number;
  refCb: (el: HTMLAnchorElement | null) => void;
  className?: string;
}) {
  return (
    <a
      ref={refCb}
      href={link(`/parts/#${c.id}`)}
      className={`tile group block aspect-[255/215] w-full max-w-[min(300px,38vh)] will-change-transform ${className}`}
      style={v({'--d': i})}
    >
      <PartArt kind={c.art} className="absolute inset-0 h-full w-full p-[10%] pt-[30%] transition-transform duration-700 ease-silk group-hover:scale-105" />
      <span className="display absolute top-5 left-5 text-[clamp(15px,1.4vw,20px)] text-ink">
        {c.name}
        <br />
        <span className="it text-red-deep">{c.italic}</span>
      </span>
      <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-red">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

/**
 * Three tall panels slide in from the right one after another (UPDRAFT's
 * fleet). One drawing spans all three: each panel shows its own third of the
 * same car, tinted by the panel colour, so the three never drift apart.
 */
function Panels() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      {threshold: 0.2},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const P = [
    {k: 'Motor', it: 'spares', href: link('/parts/'), bg: 'bg-red', fg: 'text-white', sub: 'text-white/85', body: 'Clutch kits, brakes, suspension, radiators, batteries, body parts and accessories for every popular make.'},
    {k: 'Fast', it: 'delivery', href: link('/delivery/'), bg: 'bg-paper', fg: 'text-ink', sub: 'text-ink/70', body: 'Pay by EFT and we deliver across Cape Town, or collect in store. Parts we don’t stock, we source.'},
    {k: 'Service', it: 'centre', href: link('/service-centre/'), bg: 'bg-steel', fg: 'text-ink', sub: 'text-ink/70', body: 'All types of mechanical repairs, done with parts from our own counter, plus batteries and number plates.'},
  ];

  return (
    <section ref={root} className="panels relative overflow-hidden bg-ink" aria-label="What we do">
      <div className="grid gap-[3px] md:h-svh md:min-h-[640px] md:grid-cols-3">
        {P.map((x, i) => (
          <a
            key={x.href}
            href={x.href}
            className={`panel group relative flex min-h-[340px] flex-col overflow-hidden ${x.bg} ${x.fg}`}
            style={{transitionDelay: `${0.12 + i * 0.16}s`}}
          >
            {/* One slice of the shared drawing: it is three panels wide, shifted per panel. */}
            <div className="absolute inset-x-0 bottom-[4%] hidden h-[44%] overflow-hidden opacity-80 mix-blend-multiply md:block" aria-hidden>
              <PanelCar className="absolute bottom-0 h-full max-w-none" style={{width: '300%', left: `${-100 * i}%`}} />
            </div>
            <div className="relative p-7 md:p-9 md:pt-28 xl:p-12 xl:pt-32">
              <p className={`label ${x.sub}`}>0{i + 1}</p>
              <h2 className="display mt-4 text-[clamp(40px,4.4vw,80px)]">
                <span className="block">{x.k}</span>
                <span className="it block">{x.it}</span>
              </h2>
              <p className={`mt-5 max-w-[340px] text-[16px] ${x.sub}`}>{x.body}</p>
              <span className="label mt-7 inline-flex items-center gap-2 border-b border-current pb-0.5">
                Explore <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Makes in huge type, sliding sideways as you scroll past. Moves only with
    the scrollbar, never on its own, so it needs no pause control. */
function MakeStrip() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      onFrame(() => {
        const el = root.current;
        const r = row.current;
        if (!el || !r || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const b = el.getBoundingClientRect();
        const t = (window.innerHeight - b.top) / (window.innerHeight + b.height);
        if (t < -0.1 || t > 1.1) return;
        r.style.transform = `translate3d(${(-t * 30).toFixed(2)}%, 0, 0)`;
      }),
    [],
  );
  return (
    <section ref={root} className="overflow-hidden border-y border-white/10 bg-ink py-14 md:py-20" aria-labelledby="makes-h">
      <h2 id="makes-h" className="label mb-8 px-5 text-center text-white/55 md:mb-10">
        Parts for Toyota and every popular make
      </h2>
      <div ref={row} className="flex w-max gap-10 whitespace-nowrap pl-[8vw] will-change-transform md:gap-16">
        {[...makes, ...makes].map((b, i) => (
          <span key={i} aria-hidden={i >= makes.length || undefined} className={`display text-[clamp(44px,7vw,120px)] ${i % 2 ? 'it text-red' : 'text-white'}`}>
            {b}
            <span className="ml-10 text-white/20 md:ml-16" aria-hidden>
              ✕
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
