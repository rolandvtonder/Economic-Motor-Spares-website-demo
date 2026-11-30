/**
 * The client's logo, redrawn as SVG from their shop sticker: heavy slanted
 * "ECONOMIC" lettering with a red stroke at its left edge, over a slanted red
 * bar reading "MOTOR SPARES & MECHANICAL REPAIRS CENTRE".
 *
 * The lettering uses `currentColor`, so it is black on light grounds and
 * white on the dark site (set with a text colour class). `textLength` pins
 * every line to the same width whatever font finally renders.
 * ⚠️ TODO: if the client has the original vector file, swap it in here and in
 * scripts/images.mjs.
 */
export function Logo({className = '', title = 'Economic Motor Spares & Mechanical Repairs Centre'}: {className?: string; title?: string}) {
  return (
    <svg viewBox="0 0 600 150" className={className} role={title ? 'img' : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true} focusable={false}>
      {/* red stroke down the left edge of the E, meeting the bar */}
      <path d="M58 14h16L52 104H36z" fill="#e3242b" />
      <text
        x="68"
        y="98"
        fill="currentColor"
        fontFamily="Anybody, 'Arial Black', Arial, sans-serif"
        fontStyle="italic"
        fontWeight="900"
        fontSize="104"
        textLength="515"
        lengthAdjust="spacingAndGlyphs"
        style={{fontVariationSettings: '"wdth" 112, "wght" 900'}}
      >
        ECONOMIC
      </text>
      {/* the slanted red bar with the strapline */}
      <path d="M26 106h570l-7 38H18z" fill="#e3242b" />
      <text
        x="306"
        y="134"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Anybody, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        textLength="540"
        lengthAdjust="spacingAndGlyphs"
        style={{fontVariationSettings: '"wdth" 100, "wght" 800'}}
      >
        MOTOR SPARES &amp; MECHANICAL REPAIRS CENTRE
      </text>
    </svg>
  );
}

/** Compact square mark for small spaces: a slanted "E" over the red bar. */
export function LogoMark({className = '', title}: {className?: string; title?: string}) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable={false}>
      <rect x="1" y="1" width="62" height="62" rx="14" fill="#fff" />
      <path d="M17 10h6l-8 34H9z" fill="#e3242b" />
      <path d="M26 10h28l-2 8H35l-1.2 5.2h13.6l-1.8 7.6H32l-1.4 5.6h15l-2 8H18.6z" fill="#111113" />
      <path d="M8 48h50l-2 8H6z" fill="#e3242b" />
    </svg>
  );
}
