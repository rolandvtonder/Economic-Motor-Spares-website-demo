import {useEffect, useState} from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Starts `false` on both server and client so the prerendered HTML and the
 * first client render match; the real value arrives in an effect.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(QUERY).matches;
