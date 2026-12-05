import type { Look } from "./data";

// Original flat portrait illustrations, drawn in code for the demo.
// No stock photos: every clinician is fictional, so the art is too.
export function Portrait({ look, label, className }: { look: Look; label: string; className?: string }) {
  const { skin, hair, style, shirt, bg, beard, glasses } = look;
  const shade = "rgba(0,0,0,0.12)";
  return (
    <svg viewBox="0 0 200 220" role="img" aria-label={label} className={className}>
      <rect width="200" height="220" fill={bg} />
      <circle cx="160" cy="40" r="46" fill="#fff" opacity="0.28" />
      <path d="M-10 230 C 10 120, 60 70, 120 96 C 170 118, 200 150, 214 230 Z" fill="#fff" opacity="0.14" />

      {/* hair behind head */}
      {style === "long" && <path d="M54 92 C 50 40, 150 40, 146 92 L 152 178 C 120 190, 80 190, 48 178 Z" fill={hair} />}
      {style === "locs" && (
        <g fill={hair}>
          <path d="M52 88 C 50 36, 150 36, 148 88 L 150 172 C 122 182, 78 182, 50 172 Z" />
          {[60, 72, 84, 116, 128, 140].map((x) => (
            <rect key={x} x={x - 4} y="120" width="8" height="66" rx="4" />
          ))}
        </g>
      )}
      {style === "curls" && (
        <g fill={hair}>
          {[
            [62, 70], [80, 52], [100, 46], [120, 52], [138, 70], [146, 92], [54, 92], [56, 118], [144, 118], [60, 140], [140, 140],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="20" />
          ))}
        </g>
      )}
      {style === "bun" && <circle cx="100" cy="38" r="20" fill={hair} />}

      {/* shoulders and neck */}
      <path d="M30 220 C 34 176, 62 160, 100 160 C 138 160, 166 176, 170 220 Z" fill={shirt} />
      <path d="M86 132 L 114 132 L 116 166 C 106 174, 94 174, 84 166 Z" fill={skin} />
      <path d="M86 150 C 96 158, 104 158, 114 150 L 114 140 L 86 140 Z" fill={shade} />
      <path d="M84 162 C 92 176, 108 176, 116 162 L 122 166 C 112 186, 88 186, 78 166 Z" fill="#fff" opacity="0.18" />

      {/* head */}
      <ellipse cx="100" cy="98" rx="38" ry="44" fill={skin} />
      <ellipse cx="62" cy="102" rx="6" ry="9" fill={skin} />
      <ellipse cx="138" cy="102" rx="6" ry="9" fill={skin} />

      {/* face */}
      <path d="M84 100 q 5 -5 10 0" stroke="#2b1d1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M106 100 q 5 -5 10 0" stroke="#2b1d1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="114" rx="7" ry="4" fill="#E06B5B" opacity="0.22" />
      <ellipse cx="120" cy="114" rx="7" ry="4" fill="#E06B5B" opacity="0.22" />
      <path d="M92 122 q 8 7 16 0" stroke="#6a2f2a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {beard && <path d="M64 104 C 66 150, 134 150, 136 104 C 130 124, 116 134, 100 134 C 84 134, 70 124, 64 104 Z M90 121 q 10 8 20 0 q -10 4 -20 0 Z" fill={hair} fillRule="evenodd" />}
      {glasses && (
        <g stroke="#2b1d1a" strokeWidth="2.2" fill="rgba(255,255,255,0.16)">
          <rect x="76" y="90" width="22" height="17" rx="7" />
          <rect x="102" y="90" width="22" height="17" rx="7" />
          <path d="M98 97 h4" />
        </g>
      )}

      {/* hair in front */}
      {style === "bob" && <path d="M60 104 C 52 48, 150 44, 142 104 L 146 132 C 136 136, 132 120, 132 92 C 112 84, 86 76, 70 92 C 68 118, 64 136, 54 132 Z" fill={hair} />}
      {style === "long" && <path d="M62 96 C 62 52, 140 48, 140 96 C 126 72, 96 64, 62 96 Z" fill={hair} />}
      {style === "locs" && <path d="M62 94 C 62 50, 140 50, 140 94 C 120 70, 84 70, 62 94 Z" fill={hair} />}
      {style === "waves" && (
        <path d="M60 100 C 50 44, 152 40, 142 100 C 150 130, 152 150, 140 168 C 136 140, 138 110, 132 84 C 110 70, 84 72, 68 86 C 62 110, 66 140, 60 168 C 48 150, 52 126, 60 100 Z" fill={hair} />
      )}
      {style === "bun" && <path d="M62 96 C 60 48, 140 48, 138 96 C 124 70, 80 66, 62 96 Z" fill={hair} />}
      {style === "short" && <path d="M62 92 C 60 50, 140 46, 140 92 C 134 74, 116 66, 100 70 C 86 64, 70 72, 62 92 Z" fill={hair} />}
      {style === "crop" && <path d="M62 94 C 58 44, 142 44, 140 86 C 126 72, 112 80, 96 70 C 84 78, 70 76, 62 94 Z" fill={hair} />}
      {style === "curls" && <path d="M64 92 C 70 60, 130 60, 136 92 C 120 76, 82 76, 64 92 Z" fill={hair} />}
    </svg>
  );
}
