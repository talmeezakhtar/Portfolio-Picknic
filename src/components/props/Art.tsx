// Hand-built SVG props with shading so they read as objects lying on the cloth.
// Each one can later be replaced by a photoreal render: see PropLayer `src`.

export function Microphone() {
  return (
    <svg viewBox="0 0 120 300" className="h-full w-full">
      <defs>
        <radialGradient id="mic-grille" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#c9cdd3" />
          <stop offset=".8" stopColor="#7d838c" />
          <stop offset="1" stopColor="#4b5058" />
        </radialGradient>
        <pattern id="mic-mesh" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill="rgba(40,44,50,.45)" />
        </pattern>
        <linearGradient id="mic-body" x1="0" x2="1">
          <stop offset="0" stopColor="#141414" />
          <stop offset=".35" stopColor="#4a4a4a" />
          <stop offset=".55" stopColor="#1f1f1f" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="mic-ring" x1="0" x2="1">
          <stop offset="0" stopColor="#8a8f96" />
          <stop offset=".4" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#6c7178" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="58" rx="50" ry="54" fill="url(#mic-grille)" />
      <ellipse cx="60" cy="58" rx="50" ry="54" fill="url(#mic-mesh)" />
      <path d="M14 70 Q60 92 106 70" stroke="rgba(255,255,255,.5)" strokeWidth="2" fill="none" />
      <rect x="22" y="104" width="76" height="16" rx="6" fill="url(#mic-ring)" />
      <path d="M28 118 L44 290 Q60 298 76 290 L92 118 Z" fill="url(#mic-body)" />
      <rect x="54" y="150" width="12" height="26" rx="3" fill="#2b2b2b" stroke="#555" />
      <ellipse cx="46" cy="40" rx="14" ry="9" fill="rgba(255,255,255,.7)" />
    </svg>
  );
}

export function ChaiGlass() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <defs>
        <radialGradient id="chai" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#e7b47a" />
          <stop offset=".6" stopColor="#c98a4b" />
          <stop offset="1" stopColor="#9b5f2a" />
        </radialGradient>
        <radialGradient id="glass" cx="50%" cy="50%" r="50%">
          <stop offset=".78" stopColor="rgba(255,255,255,0)" />
          <stop offset=".9" stopColor="rgba(255,255,255,.7)" />
          <stop offset="1" stopColor="rgba(180,200,210,.5)" />
        </radialGradient>
      </defs>
      {/* saucer */}
      <circle cx="100" cy="100" r="96" fill="#efe9e0" />
      <circle cx="100" cy="100" r="96" fill="none" stroke="#2c6ea6" strokeWidth="5" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="#2c6ea6" strokeWidth="1.5" strokeDasharray="4 6" />
      {/* glass seen from above */}
      <circle cx="100" cy="100" r="62" fill="url(#chai)" />
      <circle cx="100" cy="100" r="62" fill="url(#glass)" />
      <ellipse cx="82" cy="80" rx="22" ry="12" fill="rgba(255,255,255,.35)" transform="rotate(-30 82 80)" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="3" />
    </svg>
  );
}

export function Headphones() {
  return (
    <svg viewBox="0 0 260 220" className="h-full w-full">
      <defs>
        <linearGradient id="hp-band" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6a9be" />
          <stop offset="1" stopColor="#c9587a" />
        </linearGradient>
        <radialGradient id="hp-cup" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffd2dd" />
          <stop offset=".6" stopColor="#e47f9c" />
          <stop offset="1" stopColor="#a8405f" />
        </radialGradient>
      </defs>
      <path d="M40 150 C30 40 230 40 220 150" stroke="url(#hp-band)" strokeWidth="22" fill="none" strokeLinecap="round" />
      <path d="M48 140 C42 60 218 60 212 140" stroke="rgba(255,255,255,.45)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="45" cy="160" rx="38" ry="48" fill="url(#hp-cup)" />
      <ellipse cx="215" cy="160" rx="38" ry="48" fill="url(#hp-cup)" />
      <ellipse cx="45" cy="160" rx="22" ry="30" fill="#3b2a30" opacity=".85" />
      <ellipse cx="215" cy="160" rx="22" ry="30" fill="#3b2a30" opacity=".85" />
      <ellipse cx="35" cy="140" rx="8" ry="12" fill="rgba(255,255,255,.5)" />
      <ellipse cx="205" cy="140" rx="8" ry="12" fill="rgba(255,255,255,.5)" />
    </svg>
  );
}

export function Daisy({ petal = "#ffffff", center = "#f2b51f" }: { petal?: string; center?: string }) {
  const petals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs>
        <radialGradient id={`pc-${center.slice(1)}`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".5" stopColor={center} />
          <stop offset="1" stopColor="#b86d0d" />
        </radialGradient>
      </defs>
      {petals.map((r) => (
        <ellipse
          key={r}
          cx="60"
          cy="26"
          rx="9"
          ry="25"
          fill={petal}
          stroke="rgba(0,0,0,.08)"
          transform={`rotate(${r} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="16" fill={`url(#pc-${center.slice(1)})`} />
    </svg>
  );
}

export function Leaf({ color = "#4f8f3a" }: { color?: string }) {
  return (
    <svg viewBox="0 0 120 60" className="h-full w-full">
      <path d="M4 30 C30 -6 92 -4 116 30 C92 64 30 66 4 30 Z" fill={color} />
      <path d="M4 30 C30 -6 92 -4 116 30" fill="rgba(255,255,255,.15)" />
      <path d="M6 30 L114 30" stroke="rgba(0,0,0,.25)" strokeWidth="1.5" />
      {[30, 50, 70, 90].map((x) => (
        <g key={x} stroke="rgba(0,0,0,.18)" strokeWidth="1">
          <path d={`M${x} 30 L${x + 12} 16`} />
          <path d={`M${x} 30 L${x + 12} 44`} />
        </g>
      ))}
    </svg>
  );
}

export function Pencils() {
  const cols = ["#e94b3c", "#f2c230", "#2f7de1", "#3fa35a"];
  return (
    <svg viewBox="0 0 80 260" className="h-full w-full">
      {cols.map((c, i) => (
        <g key={c} transform={`translate(${i * 18} ${i * 6})`}>
          <rect x="4" y="30" width="14" height="210" fill={c} />
          <rect x="4" y="30" width="5" height="210" fill="rgba(255,255,255,.3)" />
          <path d="M4 30 L11 4 L18 30 Z" fill="#f1d3a1" />
          <path d="M9 12 L11 4 L13 12 Z" fill={c} />
          <rect x="4" y="238" width="14" height="14" fill="#c8c8c8" />
          <rect x="4" y="250" width="14" height="8" rx="3" fill="#f28fa8" />
        </g>
      ))}
    </svg>
  );
}

export function Sunglasses() {
  return (
    <svg viewBox="0 0 240 100" className="h-full w-full">
      <defs>
        <linearGradient id="lens" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#5a3a2a" />
          <stop offset=".5" stopColor="#1a0f0a" />
          <stop offset="1" stopColor="#3b2318" />
        </linearGradient>
      </defs>
      <path d="M8 20 L232 20" stroke="#e8b83a" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="62" cy="52" rx="52" ry="40" fill="url(#lens)" stroke="#e8b83a" strokeWidth="7" />
      <ellipse cx="178" cy="52" rx="52" ry="40" fill="url(#lens)" stroke="#e8b83a" strokeWidth="7" />
      <path d="M30 34 Q50 24 70 30" stroke="rgba(255,255,255,.45)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M146 34 Q166 24 186 30" stroke="rgba(255,255,255,.45)" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SignatureStamp() {
  return (
    <svg viewBox="0 0 100 70" className="h-full w-full" role="img" aria-label="jasmine">
      <text
        x="50"
        y="42"
        textAnchor="middle"
        fill="#2347c9"
        fontSize="30"
        fontWeight="700"
        style={{ fontFamily: "var(--font-hand), cursive" }}
        transform="rotate(-6 50 38)"
      >
        jasmine
      </text>
      {/* a quick underline flourish, as if signed */}
      <path d="M18 52 C40 47 66 49 86 43" stroke="#2347c9" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
