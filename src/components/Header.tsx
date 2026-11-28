import {useEffect, useRef} from 'react';
import {business, link, nav, tel} from '../content';
import {onFrame} from '../lib/scroll';
import {Phone} from './Icons';
import {LogoMark} from './Logo';


/**
 * The bar over the scene: badge + wordmark, the page links (wide screens
 * only), a call button and the Menu box. A gradient rather than a solid bar,
 * so it never draws a hard seam across the hero (the Marlin rule).
 */
export function Header({path, menuOpen, onMenu}: {path: string; menuOpen: boolean; onMenu: () => void}) {
  // Past the hero the gradient firms up into a bar, so the links stay legible
  // over paper and red sections. Toggled from the frame loop, not React state.
  const bar = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      onFrame(() => {
        const b = bar.current;
        if (!b) return;
        const on = window.scrollY > window.innerHeight * 0.6;
        if (b.dataset.solid !== String(on)) b.dataset.solid = String(on);
      }),
    [],
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      <div
        ref={bar}
        data-solid="false"
        className="pointer-events-none absolute inset-x-0 top-0 h-[76px] border-b border-white/10 bg-ink/80 opacity-0 backdrop-blur-xl transition-opacity duration-500 data-[solid=true]:opacity-100 md:h-[92px]"
        aria-hidden
        style={{opacity: menuOpen ? 0 : undefined}}
      />
      <div
        className={`absolute inset-0 h-[120px] bg-[linear-gradient(180deg,rgb(10_10_12/0.82)_0%,rgb(10_10_12/0.4)_50%,transparent_100%)] transition-opacity duration-500 [mask-image:linear-gradient(180deg,#000_40%,transparent)] ${
          menuOpen ? 'opacity-0' : ''
        }`}
        aria-hidden
      />
      <div className="relative flex items-center gap-6 px-4 pt-4 md:px-8 md:pt-6 xl:px-12">
        <a href={link('/')} className="pointer-events-auto flex shrink-0 items-center gap-3" aria-label={`${business.name}, home`}>
          <LogoMark className="size-11 md:size-12" />
          <span className={`hidden leading-none transition-colors duration-500 sm:block ${menuOpen ? 'max-md:text-ink' : ''}`}>
            <span className="display block text-[19px] italic">Economic</span>
            <span className="label mt-1 block text-[10px] tracking-[0.14em] opacity-75">Motor spares &amp; service centre</span>
          </span>
        </a>

        <nav aria-label="Primary" className={`hidden flex-1 justify-center transition-opacity duration-500 xl:flex ${menuOpen ? 'pointer-events-none opacity-0' : 'pointer-events-auto'}`}>
          <ul className="flex gap-8">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={link(path) === n.href ? 'page' : undefined}
                  className={`label relative py-2 transition-colors duration-300 hover:text-white ${
                    link(path) === n.href ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-red' : 'text-white/70'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pointer-events-auto ml-auto flex items-center gap-2 md:gap-3">
          <a
            href={tel}
            className={`label hidden h-12 items-center gap-2.5 rounded-full border border-white/25 px-5 text-white transition-[opacity,border-color] duration-300 hover:border-white/60 md:flex ${
              menuOpen ? 'pointer-events-none opacity-0' : ''
            }`}
          >
            <Phone className="size-4" />
            {business.phone.display}
          </a>
          <button
            type="button"
            onClick={onMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className={`label flex h-12 items-center gap-3 rounded-full px-6 backdrop-blur-md transition-colors duration-500 ${
              menuOpen ? 'bg-white text-ink' : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {menuOpen ? 'Close' : 'Menu'}
            <span aria-hidden className={`text-[18px] leading-none transition-transform duration-500 ease-silk ${menuOpen ? 'rotate-45' : ''}`}>
              +
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
