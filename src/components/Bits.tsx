import type {ReactNode} from 'react';
import {business, faqs as defaultFaqs, tel, wa} from '../content';
import {Arrow, Phone, Plus, WhatsApp} from './Icons';

/** Section heading: numbered eyebrow, mixed upright/italic display line. */
export function Heading({
  n,
  eyebrow,
  title,
  italic,
  as = 'h2',
  light = false,
  className = '',
}: {
  n?: string;
  eyebrow: string;
  title: string;
  italic?: string;
  as?: 'h2' | 'h3';
  light?: boolean;
  className?: string;
}) {
  const H = as;
  return (
    <div className={className} data-reveal>
      <p className={`label mb-4 flex items-center gap-3 ${light ? 'text-red-deep' : 'text-red-hi'}`}>
        {n && <span className={light ? 'text-ink/45' : 'text-white/45'}>{n}</span>}
        <span className="h-px w-8 bg-current" aria-hidden />
        {eyebrow}
      </p>
      <H className="display text-[clamp(32px,4.6vw,72px)]">
        {title} {italic && <span className={`it ${light ? 'text-red-deep' : 'text-red'}`}>{italic}</span>}
      </H>
    </div>
  );
}

export function WhatsAppButton({text, children, className = ''}: {text?: string; children?: ReactNode; className?: string}) {
  return (
    <a
      href={wa(text ?? 'Hi Economic Motor Spares, I need a quote for a part.')}
      target="_blank"
      rel="noopener"
      className={`label inline-flex h-13 items-center gap-3 rounded-full bg-red px-7 text-white transition-colors duration-300 hover:bg-red-deep ${className}`}
    >
      <WhatsApp className="size-[18px]" />
      {children ?? 'WhatsApp for a quote'}
    </a>
  );
}

export function CallButton({className = '', dark = false}: {className?: string; dark?: boolean}) {
  return (
    <a
      href={tel}
      className={`label inline-flex h-13 items-center gap-3 rounded-full border px-7 transition-colors duration-300 ${
        dark ? 'border-ink/25 text-ink hover:border-ink' : 'border-white/35 text-white hover:border-white'
      } ${className}`}
    >
      <Phone className="size-[18px]" />
      Call {business.phone.display}
    </a>
  );
}

export function TextLink({href, children, light = false}: {href: string; children: ReactNode; light?: boolean}) {
  return (
    <a href={href} className={`label group inline-flex items-center gap-2 ${light ? 'text-ink' : 'text-white'}`}>
      <span className="border-b border-current pb-0.5">{children}</span>
      <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

/** Closing band shared by every inner page. */
export function CtaBand({title = 'Can’t see your part?', italic = 'Ask us.', body}: {title?: string; italic?: string; body?: string}) {
  return (
    <section className="relative overflow-hidden bg-red px-5 py-20 md:px-10 md:py-28 xl:px-14">
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-1/2 opacity-15 [background:repeating-conic-gradient(#fff_0_25%,transparent_0_50%)_0_0/56px_56px] [mask-image:linear-gradient(90deg,transparent,#000)]"
      />
      <div className="relative mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-10">
        <div data-reveal>
          <h2 className="display text-[clamp(36px,5.4vw,84px)]">
            {title}
            <br />
            <span className="it">{italic}</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-[17px] text-white/90">
            {body ?? 'We stock far more than fits on a website. Send your make, model, year and engine, or a photo of the old part, and we’ll check for you.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3" data-reveal style={{'--d': 2} as React.CSSProperties}>
          <a
            href={wa('Hi Economic Motor Spares, can you check stock for me?')}
            target="_blank"
            rel="noopener"
            className="label inline-flex h-14 items-center gap-3 rounded-full bg-white px-7 text-ink transition-colors hover:bg-paper"
          >
            <WhatsApp className="size-[18px]" /> WhatsApp us
          </a>
          <a href={tel} className="label inline-flex h-14 items-center gap-3 rounded-full border border-white/60 px-7 text-white hover:border-white">
            <Phone className="size-[18px]" /> {business.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Accessible FAQ: native details/summary, mirrored into FAQPage schema. */
export function Faq({items = defaultFaqs, light = false}: {items?: {q: string; a: string}[]; light?: boolean}) {
  return (
    <div className={`divide-y ${light ? 'divide-ink/10 border-y border-ink/10' : 'divide-white/10 border-y border-white/10'}`}>
      {items.map((f, i) => (
        <details key={f.q} className="group" data-reveal style={{'--d': i} as React.CSSProperties}>
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5">
            <h3 className="text-[18px] font-semibold md:text-[20px]">{f.q}</h3>
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-full border transition-transform duration-300 group-open:rotate-45 ${
                light ? 'border-ink/20' : 'border-white/20'
              }`}
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <p className={`max-w-[760px] pb-6 text-[16px] ${light ? 'text-ink/75' : 'text-white/70'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/**
 * The fixed box bottom-right (UPDRAFT's "Join the club"): the one action
 * every visitor might want from any scroll position.
 */
export function FloatingCta({menuOpen}: {menuOpen: boolean}) {
  return (
    <a
      href={wa('Hi Economic Motor Spares, I need a quote for a part.')}
      target="_blank"
      rel="noopener"
      className={`label fixed right-4 bottom-4 z-[55] flex h-14 items-center gap-3 rounded-full px-6 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.7)] transition-[background-color,color,transform] duration-500 md:right-8 md:bottom-7 ${
        menuOpen ? 'pointer-events-none translate-y-24 bg-white text-ink' : 'bg-white text-ink hover:bg-red hover:text-white'
      }`}
    >
      <WhatsApp className="size-5" />
      Get a <em className="normal-case">quote</em>
    </a>
  );
}
