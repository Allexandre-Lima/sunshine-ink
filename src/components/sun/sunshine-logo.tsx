// Logo do estúdio em SVG: nome em serifa com o leque de raios dourados abrindo para baixo (como no perfil).
const RAYS = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40;
  const a = Math.PI * (0.06 + t * 0.88);
  const n = Math.sin(i * 7.31) * 1000;
  const r = n - Math.floor(n);
  const len = 120 + r * 150 + (i % 4 === 0 ? 50 : 0);
  return { x2: Math.cos(a) * len, y2: Math.sin(a) * len, len, w: i % 4 === 0 ? 1.6 : 0.9 };
});

export function SunshineLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-330 -70 660 400" className={className} role="img" aria-label="Sunshine Ink">
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3dc9a" />
          <stop offset="0.6" stopColor="#c9a45a" />
          <stop offset="1" stopColor="#8a6a2e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y="0" textAnchor="middle" fill="url(#logo-gold)" style={{ font: "400 64px var(--font-cormorant)", letterSpacing: "0.12em" }}>
        SUNSHINE INK
      </text>
      <g transform="translate(0 30)">
        {RAYS.map((r, i) => (
          <line key={i} data-logo-ray data-len={r.len} x1="0" y1="0" x2={r.x2} y2={r.y2} stroke="url(#logo-gold)" strokeWidth={r.w} strokeLinecap="round" strokeDasharray={r.len} strokeDashoffset="0" />
        ))}
      </g>
    </svg>
  );
}
