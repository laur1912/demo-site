// Pictogram art for the Cairnline Therapy sample brand (EMDR page only).
// Flat, geometric, cave-mark style: lime and ochre on basalt and bone.

type ArtProps = { className?: string; title?: string };

export function CairnMark({ className, title = "Cairnline Therapy" }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label={title}>
      <rect x="0" y="0" width="48" height="48" rx="14" fill="var(--cl-lime)" />
      <path d="M6 40 L17 28 L24 34 L32 24 L42 40 Z" fill="var(--cl-basalt)" />
      <ellipse cx="24" cy="21" rx="8" ry="3.6" fill="var(--cl-basalt)" />
      <ellipse cx="24" cy="14.5" rx="5.6" ry="3" fill="var(--cl-basalt)" />
      <circle cx="24" cy="9" r="2.6" fill="var(--cl-ochre)" />
    </svg>
  );
}

export function RidgeScene({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="var(--cl-ochre)" />
      <circle cx="292" cy="92" r="40" fill="var(--cl-lime)" />
      <g stroke="var(--cl-lime)" strokeWidth="6" strokeLinecap="round">
        <path d="M292 30v-14M292 168v-14M230 92h-14M368 92h-14M248 48l-10-10M346 146l-10-10M248 136l-10 10M346 38l-10 10" />
      </g>
      <path d="M-10 300 L110 132 L170 204 L250 110 L410 300 Z" fill="var(--cl-basalt)" />
      <path d="M110 132 L132 162 L118 158 L100 176 Z M250 110 L276 146 L258 140 L240 160 Z" fill="var(--cl-bone)" />
      <path d="M-10 300 L60 236 L120 270 L200 222 L300 268 L410 230 L410 300 Z" fill="#0d1612" />
      <g fill="var(--cl-bone)">
        <ellipse cx="86" cy="250" rx="13" ry="5" />
        <ellipse cx="86" cy="240" rx="9" ry="4" />
        <circle cx="86" cy="231" r="4.5" />
      </g>
    </svg>
  );
}

export function EyeGlyph({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 120 64" aria-hidden="true">
      <path d="M8 32 C30 6 90 6 112 32 C90 58 30 58 8 32 Z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="60" cy="32" r="11" fill="currentColor" />
      <path d="M22 60 h-14 l6 -6 M8 60 l6 6 M98 60 h14 l-6 -6 M112 60 l-6 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SpiralGlyph({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 32 m0 -3 a3 3 0 1 1 -3 3 a6 6 0 0 1 6 -6 a9 9 0 0 1 9 9 a12 12 0 0 1 -12 12 a15 15 0 0 1 -15 -15 a18 18 0 0 1 18 -18 a21 21 0 0 1 21 21"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HikerGlyph({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="34" cy="10" r="6" fill="currentColor" />
      <path d="M33 18 L28 36 L20 56 M28 36 L38 44 L40 58 M31 24 L42 30 M31 24 L20 30 M46 18 L44 60" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrailMap({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 400 260" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="var(--cl-bone-2)" />
      <g fill="none" stroke="var(--cl-stone)" strokeWidth="1.5">
        <path d="M-10 60 C80 30 160 90 250 50 S380 40 420 70" />
        <path d="M-10 100 C70 70 170 130 260 90 S380 80 420 110" />
        <path d="M-10 140 C90 110 170 170 270 130 S380 120 420 150" />
        <path d="M-10 190 C90 160 180 220 280 180 S380 170 420 200" />
      </g>
      <path d="M40 230 C110 200 120 150 190 140 S300 110 330 70" fill="none" stroke="var(--cl-ochre)" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      <g fill="var(--cl-basalt)">
        <circle cx="40" cy="230" r="9" />
        <path d="M330 34 c-14 0 -24 10 -24 23 c0 17 24 37 24 37 s24 -20 24 -37 c0 -13 -10 -23 -24 -23 Z" />
      </g>
      <circle cx="330" cy="57" r="8" fill="var(--cl-lime)" />
      <text x="54" y="252" fontFamily="var(--cl-sans)" fontSize="13" fontWeight="600" fill="var(--cl-basalt)">Denver, 30 min</text>
      <text x="312" y="118" textAnchor="end" fontFamily="var(--cl-sans)" fontSize="13" fontWeight="600" fill="var(--cl-basalt)">Cairnline, Boulder</text>
    </svg>
  );
}
