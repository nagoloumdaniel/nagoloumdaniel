// Génère assets/banner-dark.svg et assets/banner-light.svg. Usage : node scripts/build-banner.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const themes = {
  dark: {
    bg1: "#0B0F17", bg2: "#10182A", dot: "#8FA3C7", dotOp: 0.16,
    glow: "#3B82F6", glowOp: 0.22,
    card: "#131B2C", cardStroke: "#2A3752", cardTop: "#18223A",
    term: "#0A0F1A", termStroke: "#26324B",
    ink: "#EAF0FB", sub: "#9AA9C4", muted: "#5C6B88",
    bar: "#4C8DF6", barDim: "#2C4A80", line: "#26324B",
    ok: "#34D399", okBg: "#0F2A22", pillBg: "#131B2C", pillStroke: "#2A3752",
    shadow: "#000000", shadowOp: 0.35,
  },
  light: {
    bg1: "#F6F8FC", bg2: "#E8EEF8", dot: "#6B7FA3", dotOp: 0.18,
    glow: "#3B82F6", glowOp: 0.16,
    card: "#FFFFFF", cardStroke: "#D5DDEB", cardTop: "#F1F5FB",
    term: "#0F1626", termStroke: "#222D45",
    ink: "#0F1626", sub: "#4A5A78", muted: "#7C8BA8",
    bar: "#2F6FE0", barDim: "#B8CCF0", line: "#DCE3F0",
    ok: "#0F9F6E", okBg: "#DDF5EC", pillBg: "#FFFFFF", pillStroke: "#D5DDEB",
    shadow: "#1B2B4D", shadowOp: 0.14,
  },
};

const sans = "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const mono = "ui-monospace, 'Cascadia Code', Consolas, Menlo, monospace";

function banner(t) {
  const bars = [46, 70, 54, 92, 78, 108]
    .map((h, i) => {
      const x = 800 + i * 34;
      return `<rect class="bar" style="animation-delay:${i * 120}ms" x="${x}" y="${262 - h}" width="20" height="${h}" rx="6" fill="${i === 5 ? t.bar : t.barDim}"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="380" viewBox="0 0 1280 380" role="img" aria-label="Daniel Nagoloum, développeur full-stack">
  <title>Daniel Nagoloum, développeur full-stack</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.glow}" stop-opacity="${t.glowOp}"/>
      <stop offset="1" stop-color="${t.glow}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="${t.dot}" fill-opacity="${t.dotOp}"/>
    </pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.55" stop-color="#fff" stop-opacity="1"/>
    </linearGradient>
    <mask id="dotmask"><rect width="1280" height="380" fill="url(#fade)"/></mask>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="${t.shadow}" flood-opacity="${t.shadowOp * 0.6}"/>
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="${t.shadow}" flood-opacity="${t.shadowOp}"/>
    </filter>
    <clipPath id="round"><rect width="1280" height="380" rx="24"/></clipPath>
  </defs>
  <style>
    .f1{animation:float 7s ease-in-out infinite}
    .f2{animation:float 8s ease-in-out -2s infinite}
    .f3{animation:float 6s ease-in-out -4s infinite}
    .bar{transform-box:fill-box;transform-origin:50% 100%;animation:grow 1.2s cubic-bezier(.2,.8,.2,1) both}
    .dot{animation:pulse 2.4s ease-in-out infinite}
    .cur{animation:blink 1.1s steps(1) infinite}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes grow{from{transform:scaleY(.05)}to{transform:scaleY(1)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
    @keyframes blink{0%,50%{opacity:1}50.01%,100%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.f1,.f2,.f3,.bar,.dot,.cur{animation:none}}
  </style>

  <g clip-path="url(#round)">
    <rect width="1280" height="380" fill="url(#bg)"/>
    <rect width="1280" height="380" fill="url(#dots)" mask="url(#dotmask)" transform="translate(0 0)"/>
    <ellipse cx="960" cy="190" rx="420" ry="260" fill="url(#glow)"/>
  </g>
  <rect x="0.5" y="0.5" width="1279" height="379" rx="23.5" fill="none" stroke="${t.cardStroke}" stroke-opacity="0.7"/>

  <!-- Texte -->
  <g font-family="${sans}">
    <g transform="translate(72 82)">
      <rect width="232" height="34" rx="17" fill="${t.pillBg}" stroke="${t.pillStroke}"/>
      <circle class="dot" cx="20" cy="17" r="5" fill="${t.ok}"/>
      <text x="36" y="22" font-size="14" fill="${t.sub}">Disponible en alternance</text>
    </g>
    <text x="72" y="190" font-size="62" font-weight="700" fill="${t.ink}" letter-spacing="-1.5">Daniel Nagoloum</text>
    <text x="72" y="236" font-size="24" fill="${t.sub}">Développeur full-stack</text>
    <text x="72" y="282" font-size="16" fill="${t.muted}">React · Next.js · Node.js · NestJS · PostgreSQL</text>
    <text x="72" y="318" font-size="16" fill="${t.muted}">Alternance 24 mois · Île-de-France</text>
  </g>

  <!-- Fenêtre navigateur -->
  <g class="f1" filter="url(#sh)">
    <rect x="760" y="60" width="380" height="230" rx="18" fill="${t.card}" stroke="${t.cardStroke}"/>
    <path d="M760 78a18 18 0 0 1 18-18h344a18 18 0 0 1 18 18v22H760z" fill="${t.cardTop}"/>
    <line x1="760" y1="100" x2="1140" y2="100" stroke="${t.line}"/>
    <circle cx="784" cy="80" r="5" fill="${t.muted}" fill-opacity="0.55"/>
    <circle cx="802" cy="80" r="5" fill="${t.muted}" fill-opacity="0.55"/>
    <circle cx="820" cy="80" r="5" fill="${t.muted}" fill-opacity="0.55"/>
    <rect x="852" y="72" width="170" height="16" rx="8" fill="${t.line}"/>
    <rect x="784" y="122" width="120" height="12" rx="6" fill="${t.ink}" fill-opacity="0.85"/>
    <rect x="784" y="144" width="190" height="8" rx="4" fill="${t.line}"/>
    <rect x="784" y="160" width="150" height="8" rx="4" fill="${t.line}"/>
    ${bars}
    <line x1="790" y1="263" x2="1110" y2="263" stroke="${t.line}"/>
  </g>

  <!-- Terminal -->
  <g class="f2" filter="url(#sh)">
    <rect x="690" y="214" width="290" height="124" rx="16" fill="${t.term}" stroke="${t.termStroke}"/>
    <circle cx="712" cy="234" r="4.5" fill="#FF5F57"/><circle cx="728" cy="234" r="4.5" fill="#FEBC2E"/><circle cx="744" cy="234" r="4.5" fill="#28C840"/>
    <g font-family="${mono}" font-size="14">
      <text x="712" y="266" fill="#8FA3C7">$ <tspan fill="#EAF0FB">pnpm test</tspan></text>
      <text x="712" y="288" fill="#34D399">✓ tous les tests passent</text>
      <text x="712" y="310" fill="#8FA3C7">$ <tspan fill="#EAF0FB">git push</tspan><tspan class="cur" fill="#4C8DF6"> ▍</tspan></text>
    </g>
  </g>

  <!-- Réponse API -->
  <g class="f3" filter="url(#sh)">
    <rect x="1040" y="236" width="170" height="84" rx="16" fill="${t.card}" stroke="${t.cardStroke}"/>
    <text x="1062" y="264" font-family="${mono}" font-size="13" fill="${t.muted}">GET /api/projets</text>
    <rect x="1062" y="276" width="76" height="26" rx="13" fill="${t.okBg}"/>
    <circle cx="1078" cy="289" r="4" fill="${t.ok}"/>
    <text x="1089" y="294" font-family="${mono}" font-size="13" font-weight="600" fill="${t.ok}">200 OK</text>
  </g>
</svg>
`;
}

mkdirSync("assets", { recursive: true });
for (const [name, t] of Object.entries(themes)) {
  writeFileSync(`assets/banner-${name}.svg`, banner(t));
}
console.log("banner-dark.svg et banner-light.svg écrits");
