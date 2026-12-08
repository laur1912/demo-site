// Anchor's mark redrawn as a lifebuoy: a ring in four segments.
export function Lifebuoy({ size = 36, a = "#056DFA", b = "#fff", stroke }: { size?: number; a?: string; b?: string; stroke?: string }) {
  const r = 15, w = 9, c = 2 * Math.PI * r, q = c / 4;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r={r} fill="none" stroke={b} strokeWidth={w} />
      <circle cx="20" cy="20" r={r} fill="none" stroke={a} strokeWidth={w} strokeDasharray={`${q} ${q}`} strokeDashoffset={q / 2} />
      {stroke && <circle cx="20" cy="20" r={r + w / 2} fill="none" stroke={stroke} strokeWidth="1" />}
      {stroke && <circle cx="20" cy="20" r={r - w / 2} fill="none" stroke={stroke} strokeWidth="1" />}
    </svg>
  );
}
