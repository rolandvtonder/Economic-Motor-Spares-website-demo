import type {Art} from '../content';

/**
 * Line illustrations of parts, drawn for this site (no product photos from
 * anyone else's flyers). One style throughout: 200×160 canvas, 3px ink
 * strokes, round joins, one signal-red accent per drawing. They sit on the
 * white .tile cards. Replace with real shop photos when the client has them.
 */
const INK = '#111113';
const RED = '#e3242b';

const LABEL: Record<Art, string> = {
  clutch: 'Clutch disc and pressure plate',
  brake: 'Brake disc with calliper',
  battery: 'Car battery',
  suspension: 'Shock absorber with coil spring',
  radiator: 'Car radiator',
  filter: 'Oil filter and spark plug',
  body: 'Car body panel outline',
  plate: 'South African number plate',
  van: 'Delivery van',
  search: 'Magnifying glass over a gear',
  wrench: 'Spanner and screwdriver crossed',
};

function Drawing({kind}: {kind: Art}) {
  switch (kind) {
    case 'clutch':
      return (
        <>
          <circle cx="100" cy="80" r="62" />
          <circle cx="100" cy="80" r="46" />
          {Array.from({length: 24}, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={100 + Math.cos(a) * 49} y1={80 + Math.sin(a) * 49} x2={100 + Math.cos(a) * 59} y2={80 + Math.sin(a) * 59} />;
          })}
          {Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            const x = 100 + Math.cos(a) * 30;
            const y = 80 + Math.sin(a) * 30;
            return <rect key={i} x={x - 7} y={y - 4} width="14" height="8" rx="3" transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} stroke={RED} />;
          })}
          <circle cx="100" cy="80" r="14" />
          <circle cx="100" cy="80" r="6" fill={INK} />
        </>
      );
    case 'brake':
      return (
        <>
          <circle cx="92" cy="84" r="62" />
          <circle cx="92" cy="84" r="24" />
          {Array.from({length: 5}, (_, i) => {
            const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
            return <circle key={i} cx={92 + Math.cos(a) * 14} cy={84 + Math.sin(a) * 14} r="3" fill={INK} />;
          })}
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <circle key={i} cx={92 + Math.cos(a) * 44} cy={84 + Math.sin(a) * 44} r="3.5" />;
          })}
          <path d="M140 28c22 12 32 34 30 58l-22 2c2-16-4-32-18-42z" fill={RED} stroke={RED} />
        </>
      );
    case 'battery':
      return (
        <>
          <rect x="34" y="46" width="132" height="84" rx="8" />
          <rect x="50" y="32" width="22" height="14" rx="3" />
          <rect x="128" y="32" width="22" height="14" rx="3" fill={RED} stroke={RED} />
          <path d="M139 58v16M131 66h16" stroke={RED} />
          <path d="M53 66h16" />
          <rect x="54" y="88" width="92" height="22" rx="4" />
          <path d="M98 92l-8 9h10l-6 8" stroke={RED} />
        </>
      );
    case 'suspension':
      return (
        <>
          <rect x="88" y="14" width="24" height="16" rx="5" />
          <rect x="93" y="30" width="14" height="38" />
          <rect x="84" y="68" width="32" height="64" rx="6" />
          <circle cx="100" cy="146" r="7" />
          <path d="M100 132v7" />
          <path d="M70 40l60 10-60 10 60 10-60 10 60 10-60 10 60 10" stroke={RED} />
        </>
      );
    case 'radiator':
      return (
        <>
          <rect x="36" y="38" width="128" height="94" rx="6" />
          {Array.from({length: 13}, (_, i) => (
            <line key={i} x1={48 + i * 8.5} y1="48" x2={48 + i * 8.5} y2="122" />
          ))}
          <rect x="62" y="22" width="18" height="16" rx="3" />
          <path d="M164 60h14a8 8 0 0 1 8 8v26" stroke={RED} />
          <path d="M36 112H22a8 8 0 0 0-8 8v18" stroke={RED} />
        </>
      );
    case 'filter':
      return (
        <>
          <rect x="34" y="40" width="70" height="96" rx="10" />
          <rect x="44" y="26" width="50" height="14" rx="4" />
          {[58, 72, 86, 100, 114].map((y) => (
            <line key={y} x1="34" y1={y} x2="104" y2={y} />
          ))}
          <path d="M140 24h18v22h-18zM136 46h26v12h-26zM142 58h14l4 40h-22z" />
          <path d="M149 98v22M143 120h12v10" stroke={RED} />
        </>
      );
    case 'body':
      return (
        <>
          <path d="M14 112l8-24c4-10 12-16 24-18l30-4 24-20c6-4 12-6 20-6h30c10 0 18 4 24 12l14 20c8 2 12 8 12 16v24" />
          <path d="M14 112h22M74 112h56M168 112h18" />
          <circle cx="55" cy="112" r="17" />
          <circle cx="149" cy="112" r="17" />
          <circle cx="55" cy="112" r="6" fill={RED} stroke={RED} />
          <circle cx="149" cy="112" r="6" fill={RED} stroke={RED} />
          <path d="M84 66l18-16c4-3 8-4 12-4h10v20zM132 46h14c6 0 10 2 14 8l8 12h-36z" />
        </>
      );
    case 'plate':
      return (
        <>
          <rect x="14" y="46" width="172" height="68" rx="8" />
          <rect x="22" y="54" width="156" height="52" rx="4" strokeWidth="1.5" />
          <text x="106" y="90" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="700" fill={INK} stroke="none" textLength="132" lengthAdjust="spacingAndGlyphs">
            CA 123-456
          </text>
          <rect x="14" y="46" width="16" height="68" rx="0" fill={RED} stroke="none" />
        </>
      );
    case 'van':
      return (
        <>
          <path d="M50 118V46h76l26 30 22 8v34" />
          <path d="M126 46v38h48" />
          <path d="M136 56l14 18" />
          <path d="M50 118h18M100 118h40M170 118h4" />
          <circle cx="84" cy="118" r="15" />
          <circle cx="155" cy="118" r="15" />
          <path d="M10 62h28M18 80h24M6 98h34" stroke={RED} />
          <path d="M62 66h48" stroke={RED} />
        </>
      );
    case 'wrench':
      return (
        <>
          <path d="M58 132l58-58" strokeWidth="14" />
          <path d="M58 132l58-58" strokeWidth="8" stroke="#fff" />
          <path d="M116 74a26 26 0 1 0 22-36l-14 14 4 14 14 4 14-14a26 26 0 0 1-36 22" />
          <circle cx="58" cy="132" r="4" fill={INK} />
          <path d="M78 46l62 62" stroke={RED} strokeWidth="10" />
          <path d="M140 108l20 20a8 8 0 0 1-11 11l-20-20" stroke={RED} />
          <path d="M66 34l16 16-8 8-16-16z" fill={INK} />
        </>
      );
    case 'search':
      return (
        <>
          <g transform="translate(78 70)">
            {Array.from({length: 8}, (_, i) => (
              <rect key={i} x="-7" y="-46" width="14" height="14" rx="2" transform={`rotate(${i * 45})`} />
            ))}
            <circle r="34" />
            <circle r="13" fill={RED} stroke={RED} />
          </g>
          <circle cx="128" cy="92" r="30" strokeWidth="5" />
          <path d="M150 114l30 30" strokeWidth="9" />
        </>
      );
  }
}

export function PartArt({kind, className = '', label = true}: {kind: Art; className?: string; label?: boolean}) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label ? LABEL[kind] : undefined}
      aria-hidden={label ? undefined : true}
      focusable={false}
    >
      <Drawing kind={kind} />
    </svg>
  );
}

/**
 * One wide drawing for the three home-page panels: a hatchback in profile
 * on a kerb line, 600×200, sliced into thirds by the panels (the UPDRAFT
 * "three panels, one film" idea, with a drawing instead of footage).
 */
export function PanelCar({className = '', style}: {className?: string; style?: React.CSSProperties}) {
  return (
    <svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMax meet" className={className} style={style} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
      <path d="M0 176h600" strokeWidth="1.5" opacity="0.5" />
      <path d="M40 150l14-38c6-14 18-22 34-25l70-10 70-46c10-6 22-9 34-9h110c20 0 36 8 48 22l42 50c26 4 44 12 56 24 8 8 12 18 12 30v2" />
      <path d="M40 150h50M200 150h220M530 150h26" />
      <path d="M192 86l56-38c8-5 16-7 26-7h46v45zM334 41h56c14 0 24 4 32 14l26 31h-114z" />
      <path d="M326 41v108" opacity="0.6" />
      <path d="M200 112h20M350 112h20" />
      <circle cx="145" cy="150" r="38" />
      <circle cx="145" cy="150" r="20" />
      <circle cx="475" cy="150" r="38" />
      <circle cx="475" cy="150" r="20" />
      <path d="M548 102h20" stroke={RED} strokeWidth="6" />
      <path d="M44 118h16" stroke={RED} strokeWidth="6" />
    </svg>
  );
}
