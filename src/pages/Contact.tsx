import {useState, type FormEvent} from 'react';
import {addressLine, business, faqs, hoursText, link, mapsUrl, tel, wa} from '../content';
import {PageHero} from '../components/PageHero';
import {Faq, Heading} from '../components/Bits';
import {Clock, Mail, Phone, Pin, WhatsApp} from '../components/Icons';

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(`${business.name}, ${addressLine}`)}&output=embed`;

/**
 * The enquiry form needs no server: it writes a WhatsApp message from the
 * fields and opens WhatsApp with it ready to send. Labels are always visible;
 * errors sit under the field they belong to and are announced.
 */
function QuoteForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const next: Record<string, string> = {};
    if (!get('name')) next.name = 'Please tell us your name.';
    if (!get('vehicle')) next.vehicle = 'Add the make, model and year so we can find the right part.';
    if (!get('part')) next.part = 'Tell us which part or job you need.';
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    const msg = [`Hi Economic Motor Spares, my name is ${get('name')}.`, `Vehicle: ${get('vehicle')}`, `Need: ${get('part')}`, get('notes') && `Notes: ${get('notes')}`].filter(Boolean).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
  };

  const field = (name: string, label: string, hint: string, props: Record<string, unknown> = {}, area = false, optional = false) => {
    const err = errors[name];
    const common = {
      id: `f-${name}`,
      name,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': `f-${name}-hint${err ? ` f-${name}-err` : ''}`,
      className: `w-full rounded-2xl border bg-white/5 px-4 text-[16px] text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none ${
        err ? 'border-red-hi' : 'border-white/20'
      } ${area ? 'min-h-28 py-3' : 'h-13'}`,
      ...props,
    };
    return (
      <div>
        <label htmlFor={`f-${name}`} className="label mb-2 block text-white/85">
          {label}
          {!optional && <span className="text-red-hi"> *</span>}
        </label>
        {area ? <textarea {...common} /> : <input {...common} />}
        <p id={`f-${name}-hint`} className="mt-1.5 text-[13px] text-white/55">
          {hint}
        </p>
        {err && (
          <p id={`f-${name}-err`} role="alert" className="mt-1 text-[14px] font-semibold text-red-hi">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="glass space-y-5 rounded-[32px] p-7 md:p-10" aria-labelledby="quote-h">
      <h2 id="quote-h" className="display text-[28px]">
        Ask for a <span className="it text-red">quote</span>
      </h2>
      {field('name', 'Your name', 'So we know who we’re talking to.', {autoComplete: 'name', type: 'text'})}
      {field('vehicle', 'Vehicle', 'Make, model, year and engine if you know it, e.g. Toyota Etios 1.5 2018.', {type: 'text'})}
      {field('part', 'Part or job', 'e.g. clutch kit, front brake pads, battery, number plates.', {type: 'text'})}
      {field('notes', 'Anything else', 'Optional.', {}, true, true)}
      <button type="submit" className="label flex h-14 w-full items-center justify-center gap-3 rounded-full bg-red text-white transition-colors hover:bg-red-deep">
        <WhatsApp className="size-5" /> Send on WhatsApp
      </button>
      <p className="text-[13px] text-white/55">Opens WhatsApp with your message ready to send. Nothing is stored on this website.</p>
    </form>
  );
}

export function Contact() {
  const rows = [
    {icon: Pin, k: 'Address', v: `${addressLine}, ${business.address.postalCode}`, href: mapsUrl, ext: true},
    {icon: Phone, k: 'Cell', v: business.phone.display, href: tel},
    {icon: Phone, k: 'Landline', v: business.landline.display, href: `tel:${business.landline.tel}`},
    {icon: WhatsApp, k: 'WhatsApp', v: business.whatsapp.display, href: wa(), ext: true},
    ...(business.email ? [{icon: Mail, k: 'Email', v: business.email, href: `mailto:${business.email}`}] : []),
    {icon: Clock, k: 'Trading hours', v: hoursText.join(' · ')},
  ];

  return (
    <>
      <PageHero
        crumbs={[{label: 'Home', href: link('/')}, {label: 'Contact', href: link('/contact/')}]}
        eyebrow="Contact & directions"
        lines={[{t: 'Find us on'}, {t: 'Belgravia Road,', i: true, red: true}, {t: 'Athlone.', i: true}]}
        body={`${addressLine}. Call ${business.phone.display} or ${business.landline.display}, or WhatsApp us for stock, prices and delivery.`}
      />

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Heading n="01" eyebrow="Get in touch" title="Talk to" italic="the counter." />
            <dl className="mt-10 divide-y divide-white/10 border-y border-white/10" data-reveal>
              {rows.map(({icon: Icon, k, v, href, ext}) => (
                <div key={k} className="flex items-start gap-5 py-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/8 text-red-hi">
                    <Icon />
                  </span>
                  <div>
                    <dt className="label text-white/55">{k}</dt>
                    <dd className="mt-1 text-[18px]">
                      {href ? (
                        <a href={href} {...(ext ? {target: '_blank', rel: 'noopener'} : {})} className="hover:text-red-hi">
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal>
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="bg-char" aria-label="Map">
        <div className="relative h-[60svh] min-h-[380px] w-full">
          <iframe
            title={`Map: ${business.name}, ${addressLine}`}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[0.6] invert-[0.92] hue-rotate-180"
          />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener"
            className="label absolute bottom-5 left-5 flex h-13 items-center gap-2 rounded-full bg-red px-6 text-white shadow-lg hover:bg-red-deep"
          >
            <Pin className="size-4" /> Open in Google Maps
          </a>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="mx-auto max-w-[1100px]">
          <Heading n="02" eyebrow="Questions" title="Before you" italic="visit." />
          <div className="mt-10">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
