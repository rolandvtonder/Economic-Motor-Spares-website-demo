/**
 * One icon family: 24px grid, 1.8 stroke, round caps. Icons beside visible
 * text are decorative (aria-hidden); icon-only controls get their own label.
 */
type P = {className?: string};
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export const Phone = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const WhatsApp = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z" />
    <path d="M9 8.6c.2-.4.5-.5.8-.5h.6l.9 2.1-.7.9c.5 1 1.3 1.8 2.3 2.3l.9-.7 2.1.9v.6c0 .3-.1.6-.5.8-.6.4-1.5.5-2.4.1a9 9 0 0 1-4.4-4.4c-.4-.9-.3-1.8.1-2.4z" />
  </svg>
);

export const Pin = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const Clock = ({className}: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const Mail = ({className}: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Arrow = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const Check = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const Plus = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Facebook = ({className}: P) => (
  <svg {...base} className={className}>
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5z" />
  </svg>
);

export const Instagram = ({className}: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

/** Two crossed chequered flags, the badge's mark, as a small glyph. */
export const Flags = ({className}: P) => (
  <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden focusable={false} className={className}>
    <path d="M4 25 14.5 6" stroke="currentColor" strokeWidth="1.6" />
    <path d="M24 25 13.5 6" stroke="currentColor" strokeWidth="1.6" />
    <path d="M14.4 6.2 6.2 4.4 5 10.4l8 1.6z" fill="#fff" />
    <path d="M10.3 5.3 8.3 4.9l-.4 2 2.1.4zM9.9 7.3 7.9 6.9l-.4 2 2 .4zM12.4 7.8l-2-.4-.4 2 2 .4zM8.3 4.9 6.2 4.4l-.4 2 2.1.5zM12.8 5.8l-2.1-.4-.3 1.9 2 .5z" fill="#111" />
    <path d="M13.6 6.2 21.8 4.4 23 10.4l-8 1.6z" fill="#fff" />
    <path d="m17.7 5.3 2-.4.4 2-2.1.4zM18.1 7.3l2-.4.4 2-2 .4zM15.6 7.8l2-.4.4 2-2 .4zM19.7 4.9l2.1-.5.4 2-2.1.5zM15.2 5.8l2.1-.4.3 1.9-2 .5z" fill="#111" />
  </svg>
);
