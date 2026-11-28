import {nav} from '../content';
import {Scene} from '../components/Scene';
import {WhatsAppButton} from '../components/Bits';

export function NotFound() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden bg-ink px-5 text-center">
      <Scene />
      <div className="relative">
        <p className="label text-red-hi">Error 404</p>
        <h1 className="display mt-5 text-[clamp(48px,9vw,150px)]">
          Wrong <span className="it text-red">turn.</span>
        </h1>
        <p className="lede mx-auto mt-6 max-w-[460px] text-white/80">That page isn’t here. Try one of these, or ask us directly.</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="label inline-flex h-11 items-center rounded-full border border-white/25 px-5 hover:border-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
