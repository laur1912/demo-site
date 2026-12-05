// Hand-drawn style line art for the Two Larks rebrand: two larks on a stem of
// larkspur. Drawn here as simple SVG paths, not taken from any reference.

export function LarkMark({ size = 40, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 40c6-9 16-12 24-8 3 1 5 4 5 7-6 2-13 3-19 1-4-1-7 0-10 0z" />
        <path d="M37 39c3-2 7-2 9 0" />
        <circle cx="31" cy="34" r="0.8" fill={color} />
        <path d="M56 26c-6-8-15-10-22-5-2 2-3 5-2 7 6 1 12 1 17-2 3-1 5-1 7 0z" />
        <path d="M33 27c-3-1-6 0-8 2" />
        <circle cx="38" cy="24" r="0.8" fill={color} />
        <path d="M20 50c8 3 18 3 26-2" />
      </g>
    </svg>
  );
}

export function Larkspur({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 320" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 318C58 250 62 170 57 40" />
        <path d="M59 250c-14-6-26-20-30-38 14 4 25 16 30 30" />
        <path d="M60 210c14-4 28-16 33-33-15 3-27 14-32 27" />
        {[52, 74, 96, 118, 140, 162].map((y, i) => (
          <g key={y} transform={`translate(${i % 2 ? 66 : 50} ${y})`}>
            <path d="M0 0c-6-6-14-5-16 1 5 5 12 5 16-1z" />
            <path d="M0 0c6-6 14-5 16 1-5 5-12 5-16-1z" />
            <path d="M0 0c-1 6 0 10 3 13" />
          </g>
        ))}
        <path d="M57 40c-2-8 0-14 4-18" />
        <circle cx="61" cy="20" r="2.4" />
      </g>
    </svg>
  );
}
