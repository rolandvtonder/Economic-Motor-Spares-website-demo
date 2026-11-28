export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Linear 0→1 as `p` runs from `a` to `b`, clamped. Positions that should
    track the scrollbar exactly use this. */
export const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/** Cubic ease-out version of `ramp`, for things that arrive and settle. */
export const span = (p: number, a: number, b: number) => 1 - Math.pow(1 - ramp(p, a, b), 3);

/**
 * Scroll progress through a tall section whose child is `position: sticky`.
 * 0 when the section's top meets the viewport top, 1 when the sticky child
 * is about to unpin.
 */
export function pinProgress(el: HTMLElement): {p: number; rect: DOMRect; vh: number} {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const range = Math.max(1, rect.height - vh);
  return {p: clamp(-rect.top / range), rect, vh};
}
