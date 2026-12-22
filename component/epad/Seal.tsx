import { siteConfig } from "@/lib/site";

/** Rubber-stamp blue, used by the seals, as ink on paper. */
const STAMP_INK = "#1f3a8f";

// The Q mark from the company logo (quitesoliton-logo-black.svg), drawn in one colour.
const Q_PATHS = [
  "M250.433 380.143C174.456 380.143 112.87 319.802 112.87 245.374C112.87 170.945 174.463 110.605 250.433 110.605C326.41 110.605 387.996 170.945 387.996 245.374C387.996 254.289 387.092 262.992 385.403 271.421L467.032 366.492C487.881 330.782 499.856 289.463 499.856 245.374C499.856 110.415 388.187 1.00977 250.426 1.00977C112.665 1.00977 1.00977 110.415 1.00977 245.374C1.00977 380.333 112.679 489.738 250.44 489.738C282.6 489.738 313.305 483.712 341.536 472.852L261.518 379.67C257.858 379.952 254.17 380.143 250.433 380.143Z",
  "M0.577021 244.906C-9.43548 110.015 112.341 0 250.218 0C388.095 0 499.858 109.648 499.858 244.906C499.858 289.093 487.873 330.504 467.007 366.293L385.309 271.012C386.999 262.564 387.904 253.841 387.904 244.906C387.904 170.306 326.266 109.838 250.225 109.838C200.325 109.838 156.626 135.88 132.479 174.868C132.479 174.868 -1.38164 270.143 31.3075 359.202C31.3004 359.194 7.52072 338.415 0.577021 244.906Z",
  "M217.549 275.227C217.549 275.227 382.618 469.157 387.083 473.602C391.542 478.04 512 473.602 512 473.602C512 473.602 351.389 281.144 342.465 278.185C333.542 275.227 217.549 275.227 217.549 275.227Z"
];

/**
 * The company seal: a round rubber stamp with the company name around the top,
 * the city and country around the bottom, and the Q mark in the middle. Slightly
 * turned and textured so it reads as stamped, not printed.
 */
export function CompanySeal({ className = "" }: { className?: string }) {
  const { address } = siteConfig;
  return (
    <svg
      viewBox="0 0 100 100"
      aria-label={`${siteConfig.name} seal`}
      role="img"
      className={`rotate-[-11deg] mix-blend-multiply ${className}`}
    >
      <defs>
        <path id="epad-seal-top" d="M 15,50 A 35,35 0 0 1 85,50" />
        <path id="epad-seal-bottom" d="M 7.5,50 A 42.5,42.5 0 0 0 92.5,50" />
        {/* Uneven ink: white (kept) everywhere except where the noise peaks, which knocks small gaps out of the stamp. */}
        <filter id="epad-seal-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -4 3.2"
          />
        </filter>
        <mask id="epad-seal-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" filter="url(#epad-seal-noise)" />
        </mask>
      </defs>
      <g mask="url(#epad-seal-mask)" fill={STAMP_INK} stroke={STAMP_INK} opacity="0.88">
        <circle cx="50" cy="50" r="47.6" fill="none" strokeWidth="2.2" />
        <circle cx="50" cy="50" r="44.6" fill="none" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="30.5" fill="none" strokeWidth="0.9" />
        <circle cx="50" cy="50" r="28.6" fill="none" strokeWidth="0.35" />

        <text strokeWidth="0.4" strokeLinejoin="round" fontSize="8" fontWeight="700" letterSpacing="1.05" fontFamily="Arial, Helvetica, sans-serif">
          <textPath href="#epad-seal-top" startOffset="50%" textAnchor="middle">
            {siteConfig.name.toUpperCase()}
          </textPath>
        </text>
        <text strokeWidth="0.35" strokeLinejoin="round" fontSize="6.2" fontWeight="700" letterSpacing="1.4" fontFamily="Arial, Helvetica, sans-serif">
          <textPath href="#epad-seal-bottom" startOffset="50%" textAnchor="middle">
            {`${address.city} · ${address.country}`.toUpperCase()}
          </textPath>
        </text>
        <Star x={10.4} y={50} />
        <Star x={89.6} y={50} />

        {/* The Q alone in the middle, centred in the inner ring. */}
        <g transform="translate(33.6 34.3) scale(0.064)" stroke="none">
          {Q_PATHS.map((d) => (
            <path key={d.slice(0, 12)} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}

/** "Founder & Chief Executive Officer" → "FOUNDER & CEO", to fit around a seal. */
export function sealRole(title: string) {
  return title
    .replace(/chief executive officer/i, "CEO")
    .replace(/chief operating officer/i, "COO")
    .replace(/chief technology officer/i, "CTO")
    .replace(/managing director/i, "MD")
    .toUpperCase()
    .trim();
}

/**
 * The signatory's seal. The whole seal is the Q of the logo: one ring with the
 * Q's slanted tail breaking out of it at the lower right. Inside, the company
 * name runs around the top and the signatory's name and role sit in the middle.
 */
export function SignatorySeal({ name, role, className = "" }: { name: string; role: string; className?: string }) {
  const displayName = (name || "Signatory").toUpperCase();
  // The tail, traced from the logo's Q and scaled to this ring: it starts inside,
  // crosses the ring at the lower right, and ends in a flat, level cut.
  const tail = "60.2,72.1 75.4,72.4 91.6,90.6 76.4,90.6";
  return (
    <svg viewBox="0 0 112 112" aria-label={`Seal of ${name}, ${role}`} role="img" className={`rotate-[-9deg] mix-blend-multiply ${className}`}>
      <defs>
        <path id="epad-founder-top" d="M 23,52 A 29,29 0 0 1 81,52" />
        {/* Clears a gap in the rings around the tail, as in the logo. */}
        <mask id="epad-founder-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="112" height="112">
          <rect width="112" height="112" fill="#fff" />
          <polygon points={tail} fill="#000" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </mask>
      </defs>
      <g fill={STAMP_INK} stroke={STAMP_INK} opacity="0.92">
        <g mask="url(#epad-founder-gap)" fill="none">
          <circle cx="52" cy="52" r="42" strokeWidth="2.6" />
          <circle cx="52" cy="52" r="37.2" strokeWidth="0.45" />
        </g>
        <polygon points={tail} stroke="none" />

        <text stroke="none" fontSize="5.6" fontWeight="700" letterSpacing="2.3" fontFamily="Arial, Helvetica, sans-serif">
          <textPath href="#epad-founder-top" startOffset="50%" textAnchor="middle">
            {siteConfig.name.toUpperCase()}
          </textPath>
        </text>
        <polygon points="18.6,58.6 20,57.2 21.4,58.6 20,60" stroke="none" />
        <polygon points="82.6,58.6 84,57.2 85.4,58.6 84,60" stroke="none" />

        <text
          x="52"
          y="55.5"
          stroke="none"
          fontSize="8.4"
          fontWeight="700"
          letterSpacing="0.6"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          {...(displayName.length > 11 ? { textLength: 46, lengthAdjust: "spacingAndGlyphs" } : {})}
        >
          {displayName}
        </text>
        <line x1="36" y1="59.6" x2="68" y2="59.6" strokeWidth="0.45" />
        <text
          x="52"
          y="65.4"
          stroke="none"
          fontSize="4.1"
          fontWeight="700"
          letterSpacing="1.5"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          {...(role.length > 16 ? { textLength: 38, lengthAdjust: "spacingAndGlyphs" } : {})}
        >
          {role}
        </text>
      </g>
    </svg>
  );
}

function Star({ x, y }: { x: number; y: number }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 5 : 2.4;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(x + r * Math.cos(a)).toFixed(2)},${(y + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return <polygon points={points} stroke="none" />;
}
