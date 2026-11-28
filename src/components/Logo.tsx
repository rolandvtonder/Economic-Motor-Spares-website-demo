/**
 * Placeholder brand mark: a slanted "E" on a signal-red tile, with speed
 * lines. Original artwork, drawn for this site. ⚠️ TODO: swap for the
 * client's own logo when they send it (keep the same props).
 * The same drawing lives in scripts/logo.svg for the favicon and share image.
 */
export function LogoMark({className = '', title}: {className?: string; title?: string}) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} focusable={false}>
      {title && <title>{title}</title>}
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#e3242b" />
      <path d="M27 14h25l-2.6 7.5H35.6l-1.4 4.4h12.4l-2.5 7.2H31.8l-1.5 4.6H44l-2.6 7.5H16.4z" fill="#fff" />
      <path d="M8 31h11M5 38h11M10 45h8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Mark + two-line wordmark, used in the header and footer. */
export function Logo({tone = 'light', small = false}: {tone?: 'light' | 'dark'; small?: boolean}) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={small ? 'size-11' : 'size-12 md:size-13'} />
      <span className={`leading-none ${tone === 'dark' ? 'text-ink' : ''}`}>
        <span className="display block text-[19px] italic">Economic</span>
        <span className="label mt-1 block text-[10px] tracking-[0.14em] opacity-75">Motor spares &amp; service centre</span>
      </span>
    </span>
  );
}
