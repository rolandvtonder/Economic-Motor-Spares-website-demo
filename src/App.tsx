import {useCallback, useEffect, useRef, useState} from 'react';
import {lockScroll, startScroll} from './lib/scroll';
import {useReducedMotion} from './hooks/useReducedMotion';
import {useReveals} from './hooks/useReveals';
import {Header} from './components/Header';
import {Menu} from './components/Menu';
import {Footer} from './components/Footer';
import {FloatingCta} from './components/Bits';
import type {Route} from './routes';

export default function App({route}: {route: Route}) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  useEffect(() => startScroll(reduced), [reduced]);
  useReveals(route.path);

  // Lock the page while the menu is open; on close, hand focus back to the
  // button that opened it (only on a real close, never on first load).
  const wasOpen = useRef(false);
  useEffect(() => {
    lockScroll(open);
    if (wasOpen.current && !open) document.querySelector<HTMLButtonElement>('[aria-controls="site-menu"]')?.focus({preventScroll: true});
    wasOpen.current = open;
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const Page = route.Component;

  return (
    <>
      <a href="#main" className="label fixed top-3 left-3 z-[80] -translate-y-24 rounded-full bg-white px-5 py-3 text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Header path={route.path} menuOpen={open} onMenu={() => setOpen((o) => !o)} />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
      <Menu open={open} path={route.path} onClose={close} />
      <FloatingCta menuOpen={open} />
      <div className="grain" aria-hidden />
    </>
  );
}
