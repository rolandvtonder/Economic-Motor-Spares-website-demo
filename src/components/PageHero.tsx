import {useEffect, useRef, type ReactNode} from 'react';
import {clamp} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {prefersReducedMotion} from '../hooks/useReducedMotion';
import {Scene} from './Scene';
import {PartArt} from './PartArt';
import type {Art} from '../content';

export type Line = {t: string; i?: boolean; red?: boolean};


/**
 * Inner-page hero (the UPDRAFT hero): the track scene with a big headline of
 * mixed upright and italic lines, a short paragraph and an optional product
 * tile. Scrolling on, the whole stage blurs, dims and sinks back, which reads
 * as the camera pulling away rather than a fade.
 */
export function PageHero({
  crumbs,
  eyebrow,
  lines,
  body,
  art,
  children,
}: {
  crumbs: {label: string; href: string}[];
  eyebrow: string;
  lines: Line[];
  body: string;
  art?: Art;
  children?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onFrame(() => {
        const el = root.current;
        const s = stage.current;
        if (!el || !s || prefersReducedMotion()) return;
        const r = el.getBoundingClientRect();
        const h = Math.max(1, r.height);
        const p = clamp(-r.top / h);
        s.style.transform = `translate3d(0, ${(p * h * 0.45).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
        s.style.filter = p > 0.01 ? `blur(${(p * 14).toFixed(1)}px) brightness(${(1 - p * 0.5).toFixed(3)})` : 'none';
      }),
    [],
  );

  return (
    <section ref={root} className="relative min-h-[620px] overflow-hidden bg-ink md:h-[88svh]">
      <div ref={stage} className="relative h-full origin-center will-change-transform">
        <Scene />
        <div className="relative mx-auto grid h-full max-w-[1500px] items-center gap-10 px-5 pt-32 pb-16 md:px-10 lg:grid-cols-[1.25fr_1fr] xl:px-14">
          <div>
            <nav aria-label="Breadcrumb" className="fade-in mb-6" style={{'--i': 0} as React.CSSProperties}>
              <ol className="label flex flex-wrap items-center gap-2 text-white/60">
                {crumbs.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden>/</span>}
                    {i < crumbs.length - 1 ? (
                      <a href={c.href} className="hover:text-white">
                        {c.label}
                      </a>
                    ) : (
                      <span aria-current="page" className="text-white">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="label fade-in mb-4 text-red-hi" style={{'--i': 1} as React.CSSProperties}>
              {eyebrow}
            </p>
            <h1 className="display text-[clamp(44px,7vw,112px)] drop-shadow-[0_4px_30px_rgb(0_0_0/0.35)]">
              {lines.map((l, i) => (
                <span key={l.t} className="rise" style={{'--i': i} as React.CSSProperties}>
                  <span className={`${l.i ? 'it' : ''} ${l.red ? 'text-red' : ''}`}>{l.t}</span>{' '}
                </span>
              ))}
            </h1>
            <p className="lede fade-in mt-8 max-w-[520px] text-white/80" style={{'--i': lines.length} as React.CSSProperties}>
              {body}
            </p>
            {children && (
              <div className="fade-in mt-8 flex flex-wrap gap-3" style={{'--i': lines.length + 1} as React.CSSProperties}>
                {children}
              </div>
            )}
          </div>
          {art && (
            <div className="fade-in hidden lg:block" style={{'--i': 3} as React.CSSProperties}>
              <div className="tile ml-auto aspect-[4/3.4] w-full max-w-[480px] -rotate-2 p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
                <PartArt kind={art} className="h-full w-full" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
