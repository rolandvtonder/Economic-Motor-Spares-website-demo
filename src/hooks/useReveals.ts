import {useEffect} from 'react';

/**
 * Watches every `[data-reveal]` element on the page and adds `.is-in` the
 * first time each one is seen. The hidden starting state only applies under
 * `html.js` (set by an inline script), so the prerendered HTML is fully
 * visible to crawlers and to anyone with JavaScript off.
 */
export function useReveals(key: string) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      {rootMargin: '0px 0px -8% 0px'},
    );
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
