import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {business, hoursText, link, nav, socialLinks, tel, wa} from '../content';
import {Facebook, Instagram, Phone, WhatsApp} from './Icons';

/**
 * The menu: three slabs wipe in from the right one after another (ink,
 * signal red, paper); the paper one stays and holds the pages. Hovering an
 * item ripples it like heat haze off a hot track: an SVG turbulence +
 * displacement filter whose strength and phase are animated per frame.
 */
export function Menu({open, path, onClose}: {open: boolean; path: string; onClose: () => void}) {
  const [hover, setHover] = useState(-1);
  const turb = useRef<SVGFETurbulenceElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  // Animate the ripple only while something is hovered.
  useEffect(() => {
    if (hover < 0) return;
    let raf = 0;
    let t = 0;
    let amp = 0;
    const loop = () => {
      t += 0.016;
      amp = Math.min(1, amp + 0.08);
      turb.current?.setAttribute('baseFrequency', `${(0.012 + Math.sin(t * 2.1) * 0.004).toFixed(4)} ${(0.06 + Math.cos(t * 1.7) * 0.02).toFixed(4)}`);
      turb.current?.setAttribute('seed', String(Math.floor(t * 12) % 50));
      disp.current?.setAttribute('scale', (amp * 8).toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [hover]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    // Focus the first page once the paper slab has arrived.
    const id = window.setTimeout(() => first.current?.focus({preventScroll: true}), 420);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
    };
  }, [open, onClose]);

  const slab = (extra: string) =>
    `absolute inset-y-0 right-0 w-[min(40vw,560px)] max-md:w-full transition-transform duration-[800ms] ease-wipe ${extra} ${
      open ? 'translate-x-0' : 'translate-x-[104%]'
    }`;
  // Open: ink → red → paper, staggered. Close: the reverse, faster.
  const delay = (k: number): CSSProperties => ({transitionDelay: `${open ? k * 0.09 : (2 - k) * 0.06}s`});

  return (
    <div id="site-menu" inert={!open} className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <svg className="absolute size-0" aria-hidden>
        <filter id="ripple" x="-5%" y="-30%" width="110%" height="160%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Click-away */}
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-ink/50 transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <div className={slab('bg-ink')} style={delay(0)} />
      <div className={slab('bg-red')} style={delay(1)} />
      <nav
        className={slab('flex flex-col justify-between overflow-y-auto bg-paper px-8 pt-28 pb-8 text-ink md:px-12')}
        style={delay(2)}
        aria-label="Main menu"
      >
        <ul onMouseLeave={() => setHover(-1)}>
          {nav.map((item, i) => (
            <li
              key={item.href}
              className={`transition-[opacity,transform] duration-700 ease-silk ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{transitionDelay: open ? `${0.42 + i * 0.05}s` : '0s'}}
            >
              <a
                ref={i === 0 ? first : undefined}
                href={item.href}
                aria-current={link(path) === item.href ? 'page' : undefined}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(-1)}
                className={`display relative inline-block whitespace-nowrap py-1 text-[clamp(30px,2.9vw,46px)] transition-opacity duration-300 ${
                  hover >= 0 && hover !== i ? 'opacity-35' : 'opacity-100'
                } ${i % 2 ? 'it' : ''} ${link(path) === item.href ? 'text-red-deep' : ''}`}
                style={{filter: hover === i ? 'url(#ripple)' : 'none'}}
                onClick={onClose}
              >
                {item.label}
                <sup className="label absolute -right-7 top-2 text-[10px] tracking-normal text-ink/45">0{i + 1}</sup>
              </a>
            </li>
          ))}
        </ul>

        <div className={`mt-10 space-y-5 transition-opacity delay-700 duration-700 ${open ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-wrap gap-2">
            <a href={tel} className="label flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-white hover:bg-graphite">
              <Phone className="size-4" /> {business.phone.display}
            </a>
            <a href={wa('Hi Economic Motor Spares, I need a part for my car.')} target="_blank" rel="noopener" className="label flex h-12 items-center gap-2 rounded-full bg-red px-5 text-white hover:bg-red-deep">
              <WhatsApp className="size-4" /> WhatsApp
            </a>
          </div>
          <p className="text-[14px] text-ink/70">
            {business.address.street}, {business.address.suburb}, {business.address.city}
            <br />
            {hoursText.length ? hoursText.join(' · ') : 'Call for trading hours'}
          </p>
          {socialLinks.length > 0 && (
            <div className="flex gap-2">
              {socialLinks.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener" aria-label={name} className="grid size-11 place-items-center rounded-full border border-ink/15 hover:border-red hover:text-red-deep">
                  {name === 'Facebook' ? <Facebook /> : <Instagram />}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
