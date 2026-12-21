// Generates the SVGs in assets/. Run: node maak.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const K = {
  navy: '#06091D', navy2: '#101425', indigo: '#4B3BEF', blauw: '#8399FA',
  lila: '#E2DCFF', koraal: '#FF8A80', wit: '#F6F7FB', grijs: '#9AA3C7', groen: '#2BD67B',
};
const SANS = "'Segoe UI',Ubuntu,'Helvetica Neue',Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const r3 = (n) => Math.round(n * 1e4) / 1e4;

const bron = readFileSync(new URL('./assets/_beeldmerk-bron.svg', import.meta.url), 'utf8');
const merkBinnen = bron.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '');
const merk = (x, y, w, h) =>
  `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="140 60 280 250">${merkBinnen}</svg>`;

/** Typt `tekst` per teken binnen [start, eind] van een cyclus van `dur` seconden. */
function typRegel({ id, tekst, x, y, size, kleur, start, typTijd, eind, dur, charW, cursor = true }) {
  const n = [...tekst].length;
  const vals = ['0'], times = ['0'], xs = [String(x)];
  for (let i = 0; i <= n; i++) {
    vals.push(String(i * charW + (i === n ? 40 : 0)));
    times.push(String(r3((start + (typTijd * i) / n) / dur)));
    xs.push(String(x + i * charW));
  }
  vals.push('0'); times.push(String(r3(eind / dur)));
  xs.push(String(x));
  if (eind < dur) { vals.push('0'); times.push('1'); xs.push(String(x)); }
  const zicht = `0;1;1;0;0`;
  const zichtT = `0;${r3(start / dur)};${r3((eind - 0.01) / dur)};${r3(eind / dur)};1`;
  return `
  <clipPath id="${id}"><rect x="${x}" y="${y - size}" height="${size * 1.6}" width="0">
    <animate attributeName="width" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="${vals.join(';')}" keyTimes="${times.join(';')}"/>
  </rect></clipPath>
  <text x="${x}" y="${y}" clip-path="url(#${id})" font-family="${MONO}" font-size="${size}" fill="${kleur}">${esc(tekst)}</text>
  ${cursor ? `<rect y="${y - size * 0.85}" width="${size * 0.55}" height="${size}" fill="${K.koraal}" opacity="0">
    <animate attributeName="x" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="${xs.join(';')}" keyTimes="${times.join(';')}"/>
    <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="${zicht}" keyTimes="${zichtT}"/>
  </rect>` : ''}`;
}

// ---------- header ----------
function header() {
  const W = 1200, H = 400, dur = 20;
  const regels = [
    'TypeScript and PHP',
    'Astro on Cloudflare Workers',
    'Symfony and Doctrine',
  ];
  const slot = dur / regels.length;
  const typ = regels.map((t, i) => typRegel({
    id: `t${i}`, tekst: `> ${t}`, x: 372, y: 282, size: 26, kleur: K.blauw,
    start: i * slot + 0.2, typTijd: Math.min(2.4, t.length * 0.055), eind: (i + 1) * slot - 0.3, dur, charW: 15.65,
  })).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Samojin, web developer at Hupsite">
<defs>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${K.blauw}" opacity=".18"/></pattern>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
  <linearGradient id="lijn" x1="0" x2="1"><stop offset="0" stop-color="${K.indigo}" stop-opacity="0"/><stop offset=".5" stop-color="${K.koraal}"/><stop offset="1" stop-color="${K.indigo}" stop-opacity="0"/></linearGradient>
  <linearGradient id="naam" x1="0" x2="1"><stop offset="0" stop-color="${K.wit}"/><stop offset=".55" stop-color="${K.lila}"/><stop offset="1" stop-color="${K.blauw}"/></linearGradient>
  <clipPath id="kader"><rect width="${W}" height="${H}" rx="22"/></clipPath>
  <clipPath id="naamClip"><rect x="360" y="96" width="820" height="140">
    <animate attributeName="width" from="0" to="820" dur="1.1s" fill="freeze" keySplines=".22 1 .36 1" calcMode="spline" keyTimes="0;1"/>
  </rect></clipPath>
</defs>
<style>
  .blob1{animation:z1 14s ease-in-out infinite alternate}
  .blob2{animation:z2 18s ease-in-out infinite alternate}
  .blob3{animation:z1 22s ease-in-out infinite alternate-reverse}
  .merk{transform-origin:192px 200px;animation:zweef 6s ease-in-out infinite}
  .ring{transform-origin:192px 200px;animation:draai 40s linear infinite}
  .ring2{transform-origin:192px 200px;animation:draai 26s linear infinite reverse}
  .glans{animation:glans 6s linear infinite}
  .label{animation:in .8s .3s both}
  @keyframes z1{to{transform:translate(160px,60px) scale(1.15)}}
  @keyframes z2{to{transform:translate(-200px,-40px) scale(.85)}}
  @keyframes zweef{50%{transform:translateY(-10px) rotate(-2deg)}}
  @keyframes draai{to{transform:rotate(360deg)}}
  @keyframes glans{from{transform:translateX(-1200px)}to{transform:translateX(1200px)}}
  @keyframes in{from{opacity:0;transform:translateY(8px)}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<g clip-path="url(#kader)">
  <rect width="${W}" height="${H}" fill="${K.navy}"/>
  <g filter="url(#blur)">
    <circle class="blob1" cx="260" cy="120" r="190" fill="${K.indigo}" opacity=".4"/>
    <circle class="blob2" cx="1050" cy="330" r="170" fill="${K.koraal}" opacity=".28"/>
    <circle class="blob3" cx="760" cy="40" r="140" fill="${K.blauw}" opacity=".25"/>
  </g>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>

  <g class="ring"><circle cx="192" cy="200" r="138" fill="none" stroke="${K.blauw}" stroke-opacity=".25" stroke-dasharray="2 10"/>
    <circle cx="192" cy="62" r="5" fill="${K.koraal}"/></g>
  <g class="ring2"><circle cx="192" cy="200" r="162" fill="none" stroke="${K.indigo}" stroke-opacity=".35" stroke-dasharray="60 18 4 18"/>
    <circle cx="354" cy="200" r="4" fill="${K.lila}"/></g>
  <g class="merk">${merk(82, 102, 220, 196)}</g>

  <text class="label" x="372" y="88" font-family="${MONO}" font-size="16" letter-spacing="5" fill="${K.koraal}">WEB DEVELOPER · HUPSITE.NL</text>
  <g clip-path="url(#naamClip)">
    <text x="366" y="198" font-family="${SANS}" font-weight="800" font-size="112" letter-spacing="-4" fill="${K.wit}">Samojin</text>
  </g>
  ${typ}
  <text x="372" y="338" font-family="${SANS}" font-size="18" fill="${K.grijs}">Websites for small businesses at <tspan fill="${K.wit}" font-weight="700">hupsite.nl</tspan></text>

  <rect x="0" y="${H - 3}" width="${W}" height="3" fill="${K.indigo}" opacity=".5"/>
  <rect class="glans" x="0" y="${H - 3}" width="600" height="3" fill="url(#lijn)"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${K.blauw}" stroke-opacity=".2"/>
</svg>`;
}

// ---------- lighthouse ----------
function lighthouse() {
  const W = 1200, H = 300;
  const items = ['Performance', 'Accessibility', 'Best Practices', 'SEO'];
  const R = 54, O = 2 * Math.PI * R;
  const ringen = items.map((naam, i) => {
    const cx = 210 + i * 260, cy = 130, d = 0.25 + i * 0.25;
    return `<g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="${K.groen}" fill-opacity=".08" stroke="${K.groen}" stroke-opacity=".18" stroke-width="10"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${K.groen}" stroke-width="10" stroke-linecap="round"
      stroke-dasharray="${r3(O)}" stroke-dashoffset="${r3(O)}" transform="rotate(-90 ${cx} ${cy})">
      <animate attributeName="stroke-dashoffset" from="${r3(O)}" to="${r3(O * 0.05)}" begin="${d}s" dur="1.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".16 1 .3 1"/>
    </circle>
    <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-family="${SANS}" font-weight="800" font-size="36" fill="${K.groen}" opacity="0">95+
      <animate attributeName="opacity" from="0" to="1" begin="${d + 0.9}s" dur=".5s" fill="freeze"/></text>
    <text x="${cx}" y="${cy + 98}" text-anchor="middle" font-family="${SANS}" font-size="19" fill="${K.wit}">${naam}</text>
  </g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lighthouse: at least 95 in every category">
<style>.puls{animation:p 2.4s ease-in-out infinite}@keyframes p{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="${K.navy}" stroke="${K.blauw}" stroke-opacity=".2"/>
${ringen}
<circle class="puls" cx="40" cy="${H - 34}" r="5" fill="${K.groen}"/>
<text x="56" y="${H - 28}" font-family="${MONO}" font-size="15" fill="${K.grijs}">CI blocks the merge if any category drops below 95</text>
</svg>`;
}

// ---------- terminal ----------
function terminal() {
  const W = 1200, H = 330, dur = 22, x = 48, size = 19, charW = 11.45, lh = 34;
  const blok = [
    ['$', 'whoami'],
    ['>', 'Samojin, web developer at Hupsite'],
    ['$', 'cat stack.txt'],
    ['>', 'Astro · TypeScript · Tailwind · Cloudflare Workers · D1 · R2 · PHP/Symfony'],
    ['$', 'cat rules.txt'],
    ['>', 'strict CSP · WCAG 2.2 AA · no third-party scripts · no secrets in git'],
  ];
  let t = 0.4, y = 100, uit = '';
  blok.forEach(([soort, tekst], i) => {
    const cmd = soort === '$';
    if (cmd) {
      uit += `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${K.koraal}" opacity="0">samojin@hupsite<tspan fill="${K.grijs}">:</tspan><tspan fill="${K.blauw}">~</tspan><tspan fill="${K.grijs}">$</tspan>
        <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${r3(t / dur)};${r3((dur - 0.4) / dur)}"/></text>`;
      const tt = tekst.length * 0.07;
      uit += typRegel({ id: `c${i}`, tekst, x: x + 230, y, size, kleur: K.wit, start: t + 0.3, typTijd: tt, eind: dur - 0.4, dur, charW, cursor: false });
      t += 0.3 + tt + 0.35;
    } else {
      uit += `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${K.lila}" opacity="0">${esc(tekst)}
        <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${r3(t / dur)};${r3((dur - 0.4) / dur)}"/></text>`;
      t += 0.6;
    }
    y += lh;
  });
  uit += `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${K.koraal}" opacity="0">samojin@hupsite<tspan fill="${K.grijs}">:</tspan><tspan fill="${K.blauw}">~</tspan><tspan fill="${K.grijs}">$</tspan>
    <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${r3(t / dur)};${r3((dur - 0.4) / dur)}"/></text>
  <rect class="knipper" x="${x + 230}" y="${y - 16}" width="11" height="20" fill="${K.koraal}" opacity="0">
    <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${r3(t / dur)};${r3((dur - 0.4) / dur)}"/></rect>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Terminal showing who I am, my stack and my rules">
<style>.knipper{animation:k 1s steps(1) infinite}@keyframes k{50%{visibility:hidden}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="${K.navy2}" stroke="${K.blauw}" stroke-opacity=".2"/>
<path d="M18 .5h${W - 36}a17.5 17.5 0 0 1 17.5 17.5V44H.5V18A17.5 17.5 0 0 1 18 .5z" fill="${K.navy}"/>
<circle cx="30" cy="23" r="7" fill="#FF5F57"/><circle cx="54" cy="23" r="7" fill="#FEBC2E"/><circle cx="78" cy="23" r="7" fill="#28C840"/>
<text x="${W / 2}" y="28" text-anchor="middle" font-family="${MONO}" font-size="14" fill="${K.grijs}">samojin@hupsite — zsh — 120×24</text>
${uit}
</svg>`;
}

// ---------- stack ----------
function stack() {
  const W = 1200, H = 210;
  const rij1 = [['Astro', '#FF5D01'], ['TypeScript', '#3178C6'], ['Tailwind CSS', '#38BDF8'], ['Cloudflare Workers', '#F38020'], ['D1 · R2', '#F6821F']];
  const rij2 = [['PHP 8', '#777BB4'], ['Symfony', '#E2E8F0'], ['Node.js', '#5FA04E'], ['Playwright', '#2EAD33'], ['GitHub Actions', '#2088FF'], ['Vitest', '#FCC72B']];
  const rij = (lijst, y, delay0) => {
    const breed = lijst.map(([n]) => n.length * 11.6 + 60);
    const tot = breed.reduce((a, b) => a + b, 0) + (lijst.length - 1) * 16;
    let x = (W - tot) / 2;
    return lijst.map(([n, c], i) => {
      const w = breed[i], g = `<g class="pil" style="animation-delay:${r3(delay0 + i * 0.35)}s">
      <rect x="${x}" y="${y}" width="${w}" height="54" rx="27" fill="${K.navy}" stroke="${c}" stroke-opacity=".55" stroke-width="1.5"/>
      <circle cx="${x + 26}" cy="${y + 27}" r="6" fill="${c}"/>
      <text x="${x + 42}" y="${y + 34}" font-family="${SANS}" font-weight="600" font-size="18" fill="${K.wit}">${n}</text></g>`;
      x += w + 16;
      return g;
    }).join('');
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tools: Astro, TypeScript, Tailwind, Cloudflare, PHP, Symfony and more">
<style>.pil{animation:d 4s ease-in-out infinite}@keyframes d{50%{transform:translateY(-6px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${rij(rij1, 30, 0)}${rij(rij2, 120, 0.2)}
</svg>`;
}

// ---------- talen ----------
function talen() {
  const W = 1200, H = 380, tw = 172, gap = 20, x0 = (W - 6 * tw - 5 * gap) / 2, y0 = 78, th = 262;
  const lijst = [
    ['TS', 'TypeScript', '#3178C6', '#FFFFFF', ['Astro, Workers,', 'admin tooling']],
    ['PHP', 'PHP', '#8892BF', '#0B0D1F', ['Symfony, Doctrine,', 'Laravel']],
    ['JS', 'JavaScript', '#F1E05A', '#1A1A1A', ['Node scripts', 'and build tooling']],
    ['SQL', 'SQL', '#E38C00', '#1A1A1A', ['D1 (SQLite)', 'and MySQL']],
    ['<>', 'HTML', '#E34C26', '#FFFFFF', ['semantic markup,', 'WCAG 2.2 AA']],
    ['{}', 'CSS', '#A07CDB', '#0B0D1F', ['Tailwind 4', 'and design tokens']],
  ];
  const tegels = lijst.map(([mono, naam, kl, ink, sub], i) => {
    const x = x0 + i * (tw + gap), d = r3(0.15 + i * 0.12);
    return `<g class="op" style="animation-delay:${d}s"><g class="zw" style="animation-delay:${r3(i * 0.4)}s">
    <rect x="${x}" y="${y0}" width="${tw}" height="${th}" rx="20" fill="${K.navy2}" stroke="${kl}" stroke-opacity=".45" stroke-width="1.5"/>
    <rect x="${x + 1}" y="${y0 + 1}" width="${tw - 2}" height="90" rx="19" fill="url(#gl${i})"/>
    <rect x="${x + 22}" y="${y0 + 24}" width="80" height="80" rx="16" fill="${kl}"/>
    <text x="${x + 62}" y="${y0 + 76}" text-anchor="middle" font-family="${/[<{]/.test(mono) ? MONO : SANS}" font-weight="800" font-size="${mono.length > 2 ? 28 : 34}" fill="${ink}">${esc(mono)}</text>
    <text x="${x + 22}" y="${y0 + 150}" font-family="${SANS}" font-weight="700" font-size="23" fill="${K.wit}">${naam}</text>
    <rect x="${x + 22}" y="${y0 + 166}" width="36" height="4" rx="2" fill="${kl}"/>
    <text font-family="${SANS}" font-size="15" fill="${K.grijs}"><tspan x="${x + 22}" y="${y0 + 200}">${esc(sub[0])}</tspan><tspan x="${x + 22}" y="${y0 + 222}">${esc(sub[1])}</tspan></text>
  </g></g>`;
  }).join('');
  const glows = lijst.map(([, , kl], i) => `<linearGradient id="gl${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${kl}" stop-opacity=".35"/><stop offset="1" stop-color="${kl}" stop-opacity="0"/></linearGradient>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Languages: TypeScript, PHP, JavaScript, SQL, HTML and CSS">
<defs>${glows}
  <linearGradient id="veeg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="kaart"><rect width="${W}" height="${H}" rx="22"/></clipPath>
</defs>
<style>
  .op{animation:op .9s cubic-bezier(.22,1,.36,1) both}
  .zw{animation:zw 5s ease-in-out infinite}
  .veeg{animation:veeg 5s cubic-bezier(.45,0,.2,1) infinite}
  @keyframes op{from{opacity:0;transform:translateY(40px) scale(.94)}}
  @keyframes zw{50%{transform:translateY(-7px)}}
  @keyframes veeg{from{transform:translateX(-500px) skewX(-20deg)}60%,to{transform:translateX(1500px) skewX(-20deg)}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<g clip-path="url(#kaart)">
  <rect width="${W}" height="${H}" fill="${K.navy}"/>
  <text x="${x0}" y="48" font-family="${MONO}" font-size="16" letter-spacing="2" fill="${K.koraal}">// languages</text>
  ${tegels}
  <rect class="veeg" x="0" y="0" width="260" height="${H}" fill="url(#veeg)"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${K.blauw}" stroke-opacity=".2"/>
</svg>`;
}

// ---------- voet ----------
function voet() {
  const W = 1200, H = 120;
  const golf = (a, f) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W * 2; x += 20) d += ` L${x} ${r3(60 + a * Math.sin((x / W) * Math.PI * 2 * f))}`;
    return d + ` L${W * 2} ${H} Z`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<style>.g1{animation:s 12s linear infinite}.g2{animation:s 18s linear infinite reverse}.g3{animation:s 9s linear infinite}
@keyframes s{to{transform:translateX(-${W}px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<path class="g1" d="${golf(18, 2)}" fill="${K.indigo}" opacity=".35"/>
<g transform="translate(0 12)"><path class="g2" d="${golf(14, 3)}" fill="${K.blauw}" opacity=".3"/></g>
<g transform="translate(0 30)"><path class="g3" d="${golf(10, 2)}" fill="${K.navy}"/></g>
</svg>`;
}

const out = { 'header.svg': header(), 'talen.svg': talen(), 'lighthouse.svg': lighthouse(), 'terminal.svg': terminal(), 'stack.svg': stack(), 'voet.svg': voet() };
for (const [n, s] of Object.entries(out)) writeFileSync(new URL(`./assets/${n}`, import.meta.url), s);
console.log('klaar:', Object.keys(out).join(', '));
