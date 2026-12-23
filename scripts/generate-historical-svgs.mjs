import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const flagsDir = path.join(ROOT, 'public/flags/historical');
const emblemsDir = path.join(ROOT, 'public/emblems/historical');
fs.mkdirSync(flagsDir, { recursive: true });
fs.mkdirSync(emblemsDir, { recursive: true });

function wrapFlag(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200">${inner}</svg>\n`;
}

function wrapEmblem(bg1, bg2, motifSvg, motto = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="200" height="220">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <path d="M100 12 L176 38 L176 112 C176 162 142 194 100 208 C58 194 24 162 24 112 L24 38 Z" fill="url(#g)" stroke="#eab308" stroke-width="5"/>
  <path d="M100 22 L166 44 L166 110 C166 153 137 182 100 196 C63 182 34 153 34 110 L34 44 Z" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
  <g transform="translate(100,104)">${motifSvg}</g>
  ${motto ? `<rect x="34" y="182" width="132" height="20" rx="10" fill="#0f172a" stroke="#eab308" stroke-width="1.5"/><text x="100" y="196" text-anchor="middle" fill="#f8fafc" font-family="Georgia,serif" font-size="10" font-weight="bold" letter-spacing="1">${motto}</text>` : ''}
</svg>\n`;
}

function starPoints(cx, cy, rOuter, rInner, points = 5, rotDeg = -90) {
  const res = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = ((rotDeg + (i * 180) / points) * Math.PI) / 180;
    res.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return res.join(' ');
}

function hStripes(colors) {
  const h = 200 / colors.length;
  return colors
    .map((c, i) => `<rect x="0" y="${(i * h).toFixed(2)}" width="300" height="${(h + 0.5).toFixed(2)}" fill="${c}"/>`)
    .join('');
}

function vStripes(colors) {
  const w = 300 / colors.length;
  return colors
    .map((c, i) => `<rect x="${(i * w).toFixed(2)}" y="0" width="${(w + 0.5).toFixed(2)}" height="200" fill="${c}"/>`)
    .join('');
}

const eagleMotif = (color = '#eab308') =>
  `<path d="M0,-38 L8,-26 L28,-32 L20,-10 L38,4 L14,8 L22,30 L0,18 L-22,30 L-14,8 L-38,4 L-20,-10 L-28,-32 L-8,-26 Z" fill="${color}"/>
   <circle cx="0" cy="-30" r="7" fill="${color}"/>`;

const crownMotif = (color = '#facc15') =>
  `<path d="M-26,12 L-32,-14 L-14,-2 L0,-22 L14,-2 L32,-14 L26,12 Z" fill="${color}" stroke="#78350f" stroke-width="1.5"/>
   <rect x="-26" y="12" width="52" height="8" rx="2" fill="${color}"/>`;

const crescentStarMotif = (color = '#ffffff') =>
  `<path d="M8,-26 A26,26 0 1,0 8,26 A20,20 0 1,1 8,-26 Z" fill="${color}"/>
   <polygon points="${starPoints(20, 0, 11, 4.5, 5, -18)}" fill="${color}"/>`;

const crossMotif = (color = '#facc15') =>
  `<rect x="-8" y="-36" width="16" height="72" rx="2" fill="${color}"/>
   <rect x="-32" y="-10" width="64" height="16" rx="2" fill="${color}"/>`;

const sunMotif = (color = '#facc15', rays = 16) => {
  let s = '';
  for (let i = 0; i < rays; i++) {
    const a = (i * 360) / rays;
    s += `<polygon points="0,-38 4,-16 -4,-16" fill="${color}" transform="rotate(${a})"/>`;
  }
  return s + `<circle cx="0" cy="0" r="14" fill="${color}"/>`;
};

const lionMotif = (color = '#facc15') =>
  `<path d="M-22,22 L-22,-4 L-10,-22 L12,-24 L24,-10 L20,8 L28,22 L14,22 L10,8 L-8,8 L-10,22 Z" fill="${color}"/>
   <circle cx="12" cy="-22" r="10" fill="${color}"/>`;

const FLAGS_AND_EMBLEMS = {
  'imperio-romano': {
    flag: `<rect width="300" height="200" fill="#881337"/>
      <rect x="10" y="10" width="280" height="180" fill="none" stroke="#facc15" stroke-width="4"/>
      <circle cx="150" cy="84" r="44" fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="10 4"/>
      <g transform="translate(150,84) scale(0.85)">${eagleMotif('#facc15')}</g>
      <text x="150" y="164" text-anchor="middle" fill="#facc15" font-family="Georgia,serif" font-size="30" font-weight="bold" letter-spacing="6">SPQR</text>`,
    emblem: wrapEmblem('#881337', '#4c0519', eagleMotif('#facc15'), 'S·P·Q·R'),
  },
  'imperio-persa-aquemenida': {
    flag: `<rect width="300" height="200" fill="#7c2d12"/>
      <rect x="8" y="8" width="284" height="184" fill="none" stroke="#facc15" stroke-width="5"/>
      <g transform="translate(150,104)">
        <circle cx="0" cy="-28" r="14" fill="#fde047"/>
        <path d="M0,-14 L48,-32 L64,-8 L24,10 L32,38 L0,24 L-32,38 L-24,10 L-64,-8 L-48,-32 Z" fill="#facc15"/>
      </g>`,
    emblem: wrapEmblem('#7c2d12', '#451a03', eagleMotif('#fde047'), 'SHAHBAZ'),
  },
  'imperio-sassanida': {
    flag: `<rect width="300" height="200" fill="#581c87"/>
      <line x1="0" y1="0" x2="300" y2="200" stroke="#facc15" stroke-width="16"/>
      <line x1="300" y1="0" x2="0" y2="200" stroke="#facc15" stroke-width="16"/>
      <circle cx="150" cy="100" r="30" fill="#dc2626" stroke="#fde047" stroke-width="5"/>
      <polygon points="${starPoints(150, 100, 20, 8, 4, 0)}" fill="#fde047"/>`,
    emblem: wrapEmblem('#581c87', '#3b0764', `<polygon points="${starPoints(0, 0, 36, 14, 4, 0)}" fill="#fde047"/><circle r="10" fill="#dc2626"/>`, 'ERANSHAHR'),
  },
  'cartago': {
    flag: `<rect width="300" height="200" fill="#6b21a8"/>
      <g transform="translate(150,108)" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="0,-10 -28,42 28,42" fill="#facc15"/>
        <line x1="-38" y1="-12" x2="38" y2="-12"/>
        <circle cx="0" cy="-34" r="14"/>
        <path d="M-24,-54 A30,22 0 0,0 24,-54"/>
      </g>`,
    emblem: wrapEmblem('#6b21a8', '#3b0764', `<polygon points="0,-6 -24,36 24,36" fill="#facc15"/><rect x="-30" y="-14" width="60" height="7" fill="#facc15"/><circle cx="0" cy="-30" r="12" fill="none" stroke="#facc15" stroke-width="6"/>`, 'QART-HADASHT'),
  },
  'egito-ptolomaico': {
    flag: `<rect width="300" height="200" fill="#1e3a8a"/>
      <rect x="0" y="0" width="300" height="18" fill="#eab308"/>
      <rect x="0" y="182" width="300" height="18" fill="#eab308"/>
      <g transform="translate(150,102) scale(1.15)">${eagleMotif('#facc15')}</g>`,
    emblem: wrapEmblem('#1e3a8a', '#172554', eagleMotif('#facc15'), 'BASILEIA'),
  },
  'antigo-egito': {
    flag: `<rect width="300" height="200" fill="#b45309"/>
      <rect x="0" y="0" width="300" height="24" fill="#1d4ed8"/>
      <rect x="0" y="176" width="300" height="24" fill="#1d4ed8"/>
      <g transform="translate(150,100)">
        <path d="M-95,-12 Q-45,-34 -18,0 Q-45,22 -95,10 Z" fill="#fde047"/>
        <path d="M95,-12 Q45,-34 18,0 Q45,22 95,10 Z" fill="#fde047"/>
        <circle cx="0" cy="0" r="22" fill="#dc2626" stroke="#fde047" stroke-width="4"/>
      </g>`,
    emblem: wrapEmblem('#b45309', '#78350f', `<circle cx="0" cy="-14" r="16" fill="none" stroke="#fde047" stroke-width="6"/><rect x="-3" y="2" width="6" height="36" fill="#fde047"/><rect x="-18" y="6" width="36" height="6" fill="#fde047"/>`, 'KEMET'),
  },
  'imperio-macedonico': {
    flag: `<rect width="300" height="200" fill="#1e3a8a"/>
      <g transform="translate(150,100) scale(1.5)">${sunMotif('#facc15', 16)}</g>`,
    emblem: wrapEmblem('#1e3a8a', '#0f172a', sunMotif('#facc15', 16), 'MAKEDONIA'),
  },
  'imperio-mauria': {
    flag: `<rect width="300" height="200" fill="#d97706"/>
      <g transform="translate(150,100)">
        <circle r="52" fill="none" stroke="#fef08a" stroke-width="6"/>
        ${sunMotif('#fef08a', 12)}
      </g>`,
    emblem: wrapEmblem('#d97706', '#78350f', `<circle r="34" fill="none" stroke="#fef08a" stroke-width="5"/>${sunMotif('#fef08a', 12)}`, 'MAURYA'),
  },
  'dinastia-han': {
    flag: `<rect width="300" height="200" fill="#1c1917"/>
      <rect x="0" y="26" width="300" height="148" fill="#991b1b"/>
      <circle cx="150" cy="100" r="52" fill="none" stroke="#facc15" stroke-width="4"/>
      <text x="150" y="116" text-anchor="middle" fill="#facc15" font-family="serif" font-size="48" font-weight="bold">漢</text>`,
    emblem: wrapEmblem('#991b1b', '#1c1917', `<text x="0" y="14" text-anchor="middle" fill="#facc15" font-family="serif" font-size="44" font-weight="bold">漢</text>`, 'HAN'),
  },
  'reino-de-axum': {
    flag: `${hStripes(['#15803d', '#eab308', '#dc2626'])}
      <circle cx="150" cy="100" r="42" fill="#0f172a" stroke="#fde047" stroke-width="4"/>
      <g transform="translate(150,100) scale(0.8)">${crossMotif('#fde047')}</g>`,
    emblem: wrapEmblem('#15803d', '#78350f', crossMotif('#fde047'), 'AKSUM'),
  },
  'imperio-bizantino': {
    flag: `<rect width="300" height="200" fill="#991b1b"/>
      <rect x="136" y="0" width="28" height="200" fill="#eab308"/>
      <rect x="0" y="86" width="300" height="28" fill="#eab308"/>
      <text x="72" y="56" text-anchor="middle" fill="#eab308" font-family="Georgia,serif" font-size="36" font-weight="bold">Β</text>
      <text x="228" y="56" text-anchor="middle" fill="#eab308" font-family="Georgia,serif" font-size="36" font-weight="bold">Β</text>
      <text x="72" y="164" text-anchor="middle" fill="#eab308" font-family="Georgia,serif" font-size="36" font-weight="bold">Β</text>
      <text x="228" y="164" text-anchor="middle" fill="#eab308" font-family="Georgia,serif" font-size="36" font-weight="bold">Β</text>`,
    emblem: wrapEmblem('#7e22ce', '#991b1b', eagleMotif('#eab308'), 'BASILEUS'),
  },
  'imperio-mongol': {
    flag: `<rect width="300" height="200" fill="#1d4ed8"/>
      <g transform="translate(150,110)" fill="#facc15">
        <path d="M-32,12 A34,26 0 0,0 32,12 A40,34 0 0,1 -32,12 Z"/>
        <circle cx="0" cy="-10" r="18"/>
        <path d="M0,-58 C12,-42 10,-32 0,-28 C-10,-32 -12,-42 0,-58 Z"/>
      </g>`,
    emblem: wrapEmblem('#1d4ed8', '#1e3a8a', `<circle cx="0" cy="-4" r="16" fill="#facc15"/><path d="M-26,16 A28,22 0 0,0 26,16 A32,28 0 0,1 -26,16 Z" fill="#facc15"/><path d="M0,-42 C9,-30 8,-22 0,-18 C-8,-22 -9,-30 0,-42 Z" fill="#facc15"/>`, 'YEKHE MONGOL'),
  },
  'califado-abassida': {
    flag: `<rect width="300" height="200" fill="#111827"/>
      <rect x="14" y="14" width="272" height="172" fill="none" stroke="#eab308" stroke-width="4"/>
      <circle cx="150" cy="100" r="38" fill="none" stroke="#eab308" stroke-width="4"/>
      <polygon points="${starPoints(150, 100, 26, 12, 8, 0)}" fill="#eab308"/>`,
    emblem: wrapEmblem('#111827', '#1f2937', `<polygon points="${starPoints(0, 0, 32, 15, 8, 0)}" fill="#eab308"/>`, 'AL-ABBAS'),
  },
  'imperio-mali': {
    flag: `<rect width="300" height="200" fill="#b91c1c"/>
      <rect x="52" y="42" width="196" height="116" fill="#facc15"/>`,
    emblem: wrapEmblem('#b91c1c', '#78350f', crownMotif('#facc15'), 'MANSA'),
  },
  'republica-de-veneza': {
    flag: `<rect width="300" height="200" fill="#b91c1c"/>
      <rect x="16" y="16" width="268" height="168" fill="none" stroke="#eab308" stroke-width="5"/>
      <g transform="translate(150,104)">
        <circle cx="12" cy="-22" r="16" fill="none" stroke="#fde047" stroke-width="3"/>
        ${lionMotif('#facc15')}
      </g>`,
    emblem: wrapEmblem('#b91c1c', '#7f1d1d', lionMotif('#facc15'), 'SAN MARCO'),
  },
  'califado-omiada': {
    flag: `<rect width="300" height="200" fill="#f8fafc"/>
      <rect x="10" y="10" width="280" height="180" fill="none" stroke="#15803d" stroke-width="5"/>
      <g transform="translate(150,100)">${crescentStarMotif('#15803d')}</g>`,
    emblem: wrapEmblem('#15803d', '#064e3b', crescentStarMotif('#f8fafc'), 'UMAYYA'),
  },
  'imperio-carolingio': {
    flag: `<rect width="300" height="200" fill="#1e3a8a"/>
      <polygon points="0,0 240,0 300,100 240,200 0,200" fill="#dc2626"/>
      <g transform="translate(115,100)">${crossMotif('#facc15')}</g>
      <circle cx="55" cy="50" r="10" fill="#facc15"/>
      <circle cx="175" cy="50" r="10" fill="#facc15"/>
      <circle cx="55" cy="150" r="10" fill="#facc15"/>
      <circle cx="175" cy="150" r="10" fill="#facc15"/>`,
    emblem: wrapEmblem('#1e3a8a', '#991b1b', crownMotif('#facc15'), 'KAROLUS'),
  },
  'sacro-imperio-romano-germanico': {
    flag: `<rect width="300" height="200" fill="#facc15"/>
      <g transform="translate(150,106) scale(1.25)">
        ${eagleMotif('#111827')}
        <circle cx="-9" cy="-30" r="9" fill="none" stroke="#b45309" stroke-width="2"/>
        <circle cx="9" cy="-30" r="9" fill="none" stroke="#b45309" stroke-width="2"/>
      </g>`,
    emblem: wrapEmblem('#facc15', '#ca8a04', eagleMotif('#111827'), 'ROM. IMP.'),
  },
  'imperio-khmer': {
    flag: `<rect width="300" height="200" fill="#eab308"/>
      <rect x="12" y="12" width="276" height="176" fill="#991b1b"/>
      <g transform="translate(150,136)" fill="#facc15">
        <rect x="-65" y="0" width="130" height="16"/>
        <polygon points="-48,0 -36,-38 -24,0"/>
        <polygon points="-18,0 0,-62 18,0"/>
        <polygon points="24,0 36,-38 48,0"/>
      </g>`,
    emblem: wrapEmblem('#991b1b', '#78350f', `<polygon points="-32,20 -22,-14 -12,20" fill="#facc15"/><polygon points="-14,20 0,-34 14,20" fill="#facc15"/><polygon points="12,20 22,-14 32,20" fill="#facc15"/><rect x="-38" y="20" width="76" height="10" fill="#facc15"/>`, 'ANGKOR'),
  },
  'uniao-de-kalmar': {
    flag: `<rect width="300" height="200" fill="#facc15"/>
      <rect x="90" y="0" width="32" height="200" fill="#dc2626"/>
      <rect x="0" y="84" width="300" height="32" fill="#dc2626"/>`,
    emblem: wrapEmblem('#dc2626', '#991b1b', `<g transform="translate(0,-14) scale(0.55)">${crownMotif('#facc15')}</g><g transform="translate(-22,18) scale(0.45)">${crownMotif('#facc15')}</g><g transform="translate(22,18) scale(0.45)">${crownMotif('#facc15')}</g>`, 'KALMAR'),
  },
  'imperio-otomano': {
    flag: `<rect width="300" height="200" fill="#dc2626"/>
      <circle cx="132" cy="100" r="48" fill="#ffffff"/>
      <circle cx="145" cy="100" r="38" fill="#dc2626"/>
      <polygon points="${starPoints(184, 100, 22, 9, 5, -18)}" fill="#ffffff"/>`,
    emblem: wrapEmblem('#dc2626', '#7f1d1d', crescentStarMotif('#facc15'), 'DEVLET-I ALIYYE'),
  },
  'imperio-inca': {
    flag: hStripes(['#dc2626', '#f97316', '#facc15', '#ffffff', '#22c55e', '#2563eb', '#7e22ce']),
    emblem: wrapEmblem('#b45309', '#7c2d12', sunMotif('#fde047', 16), 'TAWANTINSUYO'),
  },
  'imperio-asteca': {
    flag: `${hStripes(['#0d9488', '#fef3c7', '#dc2626'])}
      <circle cx="150" cy="100" r="40" fill="#0f766e" stroke="#facc15" stroke-width="4"/>
      <g transform="translate(150,102) scale(0.75)">${eagleMotif('#facc15')}</g>`,
    emblem: wrapEmblem('#0f766e', '#991b1b', eagleMotif('#facc15'), 'TENOCHTITLAN'),
  },
  'imperio-portugues': {
    flag: `<rect width="300" height="200" fill="#f8fafc"/>
      <g transform="translate(150,108)">
        <path d="M-34,-34 L34,-34 L34,8 C34,32 18,46 0,52 C-18,46 -34,32 -34,8 Z" fill="#dc2626" stroke="#ca8a04" stroke-width="3"/>
        <path d="M-20,-20 L20,-20 L20,6 C20,20 10,30 0,34 C-10,30 -20,20 -20,6 Z" fill="#ffffff"/>
        <rect x="-4" y="-14" width="8" height="10" rx="2" fill="#1d4ed8"/>
        <rect x="-4" y="10" width="8" height="10" rx="2" fill="#1d4ed8"/>
        <rect x="-4" y="-2" width="8" height="10" rx="2" fill="#1d4ed8"/>
        <rect x="-15" y="-2" width="8" height="10" rx="2" fill="#1d4ed8"/>
        <rect x="7" y="-2" width="8" height="10" rx="2" fill="#1d4ed8"/>
        <g transform="translate(0,-48) scale(0.75)">${crownMotif('#eab308')}</g>
      </g>`,
    emblem: wrapEmblem('#1d4ed8', '#dc2626', `<circle r="32" fill="none" stroke="#facc15" stroke-width="5"/><line x1="-32" y1="0" x2="32" y2="0" stroke="#facc15" stroke-width="4"/><line x1="0" y1="-32" x2="0" y2="32" stroke="#facc15" stroke-width="4"/>`, 'LUSITANIA'),
  },
  'imperio-espanhol': {
    flag: `<rect width="300" height="200" fill="#ffffff"/>
      <line x1="0" y1="0" x2="300" y2="200" stroke="#dc2626" stroke-width="26"/>
      <line x1="300" y1="0" x2="0" y2="200" stroke="#dc2626" stroke-width="26"/>
      <g fill="#dc2626">
        <polygon points="60,26 78,24 68,42"/><polygon points="120,66 138,64 128,82"/>
        <polygon points="180,106 198,104 188,122"/><polygon points="240,146 258,144 248,162"/>
        <polygon points="240,26 222,24 232,42"/><polygon points="180,66 162,64 172,82"/>
        <polygon points="120,106 102,104 112,122"/><polygon points="60,146 42,144 52,162"/>
      </g>`,
    emblem: wrapEmblem('#dc2626', '#991b1b', crownMotif('#facc15'), 'PLUS ULTRA'),
  },
  'uniao-iberica': {
    flag: `<rect width="150" height="100" x="0" y="0" fill="#dc2626"/>
      <rect width="150" height="100" x="150" y="0" fill="#facc15"/>
      <rect width="150" height="100" x="0" y="100" fill="#facc15"/>
      <rect width="150" height="100" x="150" y="100" fill="#dc2626"/>
      <rect x="115" y="65" width="70" height="70" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="6"/>
      <g transform="translate(150,100) scale(0.5)">${crossMotif('#1d4ed8')}</g>`,
    emblem: wrapEmblem('#dc2626', '#1e3a8a', crownMotif('#facc15'), 'HISPANIA &amp; PORT.'),
  },
  'republica-das-duas-nacoes': {
    flag: `${hStripes(['#dc2626', '#ffffff', '#dc2626'])}
      <path d="M122,62 L178,62 L178,108 C178,128 164,138 150,142 C136,138 122,128 122,108 Z" fill="#b91c1c" stroke="#facc15" stroke-width="3"/>
      <g transform="translate(150,100) scale(0.55)">${eagleMotif('#ffffff')}</g>`,
    emblem: wrapEmblem('#dc2626', '#7f1d1d', eagleMotif('#ffffff'), 'RZECZPOSPOLITA'),
  },
  'imperio-mogol': {
    flag: `<rect width="300" height="200" fill="#15803d"/>
      <polygon points="0,0 300,100 0,200" fill="#166534"/>
      <g transform="translate(105,100)">
        ${sunMotif('#facc15', 16)}
        <g transform="translate(0,8) scale(0.65)">${lionMotif('#fde047')}</g>
      </g>`,
    emblem: wrapEmblem('#15803d', '#064e3b', sunMotif('#facc15', 16), 'GURKANI'),
  },
  'xogunato-tokugawa': {
    flag: `<rect width="300" height="200" fill="#f8fafc"/>
      <circle cx="150" cy="100" r="56" fill="none" stroke="#1e293b" stroke-width="8"/>
      <g transform="translate(150,100)" fill="#1e293b">
        <circle cx="0" cy="-24" r="18"/>
        <circle cx="-21" cy="14" r="18"/>
        <circle cx="21" cy="14" r="18"/>
      </g>`,
    emblem: wrapEmblem('#1e293b', '#0f172a', `<circle r="34" fill="none" stroke="#facc15" stroke-width="4"/><circle cx="0" cy="-14" r="10" fill="#facc15"/><circle cx="-12" cy="8" r="10" fill="#facc15"/><circle cx="12" cy="8" r="10" fill="#facc15"/>`, 'TOKUGAWA'),
  },
  'republica-das-provincias-unidas': {
    flag: hStripes(['#f97316', '#ffffff', '#3b82f6']),
    emblem: wrapEmblem('#1d4ed8', '#f97316', lionMotif('#facc15'), 'CONCORDIA'),
  },
  'imperio-austro-hungaro': {
    flag: `<rect x="0" y="0" width="300" height="67" fill="#dc2626"/>
      <rect x="0" y="67" width="300" height="66" fill="#ffffff"/>
      <rect x="0" y="133" width="150" height="67" fill="#dc2626"/>
      <rect x="150" y="133" width="150" height="67" fill="#15803d"/>
      <rect x="72" y="72" width="44" height="56" rx="8" fill="#dc2626" stroke="#eab308" stroke-width="3"/>
      <rect x="74" y="92" width="40" height="16" fill="#ffffff"/>
      <rect x="184" y="72" width="44" height="56" rx="8" fill="#dc2626" stroke="#eab308" stroke-width="3"/>
      <rect x="186" y="88" width="40" height="10" fill="#ffffff"/>
      <rect x="186" y="108" width="40" height="14" fill="#15803d"/>`,
    emblem: wrapEmblem('#eab308', '#b91c1c', eagleMotif('#111827'), 'INDIVISIBILITER'),
  },
  'imperio-alemao': {
    flag: hStripes(['#111827', '#ffffff', '#dc2626']),
    emblem: wrapEmblem('#facc15', '#dc2626', eagleMotif('#111827'), 'DEUTSCHES REICH'),
  },
  'reino-da-prussia': {
    flag: `<rect width="300" height="200" fill="#ffffff"/>
      <rect x="0" y="0" width="300" height="30" fill="#111827"/>
      <rect x="0" y="170" width="300" height="30" fill="#111827"/>
      <g transform="translate(135,104) scale(1.1)">${eagleMotif('#111827')}</g>`,
    emblem: wrapEmblem('#f8fafc', '#cbd5e1', eagleMotif('#111827'), 'SUUM CUIQUE'),
  },
  'imperio-do-brasil': {
    flag: `<rect width="300" height="200" fill="#15803d"/>
      <polygon points="150,16 282,100 150,184 18,100" fill="#facc15"/>
      <circle cx="150" cy="104" r="34" fill="#1e3a8a" stroke="#ca8a04" stroke-width="4"/>
      <g transform="translate(150,104) scale(0.65)">${crossMotif('#dc2626')}</g>
      <g transform="translate(150,58) scale(0.6)">${crownMotif('#eab308')}</g>`,
    emblem: wrapEmblem('#15803d', '#ca8a04', `<circle r="28" fill="#1e3a8a" stroke="#fde047" stroke-width="3"/>${crossMotif('#dc2626')}`, 'IMPÉRIO DO BRASIL'),
  },
  'gra-colombia': {
    flag: `<rect x="0" y="0" width="300" height="100" fill="#facc15"/>
      <rect x="0" y="100" width="300" height="50" fill="#1d4ed8"/>
      <rect x="0" y="150" width="300" height="50" fill="#dc2626"/>
      <circle cx="150" cy="100" r="24" fill="#ffffff" stroke="#ca8a04" stroke-width="3"/>
      <polygon points="${starPoints(150, 100, 14, 6, 5)}" fill="#eab308"/>`,
    emblem: wrapEmblem('#facc15', '#1d4ed8', `<polygon points="${starPoints(0, 0, 28, 12, 5)}" fill="#dc2626"/>`, 'COLOMBIA'),
  },
  'dinastia-qing': {
    flag: `<rect width="300" height="200" fill="#facc15"/>
      <circle cx="62" cy="58" r="22" fill="#dc2626"/>
      <path d="M98,64 Q155,22 215,58 Q258,86 226,136 Q182,172 128,140 Q158,118 192,126 Q220,104 190,78 Q145,58 106,94 Z" fill="#1e3a8a"/>`,
    emblem: wrapEmblem('#facc15', '#ca8a04', `<circle cx="-18" cy="-18" r="12" fill="#dc2626"/><path d="M-8,-10 Q18,-30 34,-4 Q40,22 10,30 Q-18,32 -24,12" fill="none" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>`, 'DA QING'),
  },
  'imperio-britanico': {
    flag: `<rect width="300" height="200" fill="#1e3a8a"/>
      <line x1="0" y1="0" x2="300" y2="200" stroke="#ffffff" stroke-width="36"/>
      <line x1="300" y1="0" x2="0" y2="200" stroke="#ffffff" stroke-width="36"/>
      <line x1="0" y1="0" x2="300" y2="200" stroke="#dc2626" stroke-width="16"/>
      <line x1="300" y1="0" x2="0" y2="200" stroke="#dc2626" stroke-width="16"/>
      <rect x="122" y="0" width="56" height="200" fill="#ffffff"/>
      <rect x="0" y="72" width="300" height="56" fill="#ffffff"/>
      <rect x="132" y="0" width="36" height="200" fill="#dc2626"/>
      <rect x="0" y="82" width="300" height="36" fill="#dc2626"/>`,
    emblem: wrapEmblem('#1e3a8a', '#dc2626', crownMotif('#facc15'), 'DIEU ET MON DROIT'),
  },
  'imperio-russo': {
    flag: hStripes(['#111827', '#facc15', '#ffffff']),
    emblem: wrapEmblem('#facc15', '#111827', eagleMotif('#111827'), 'ROSSIYA'),
  },
  'imperio-coreano': {
    flag: `<rect width="300" height="200" fill="#ffffff"/>
      <g transform="translate(150,100)">
        <path d="M-44,0 A44,44 0 0,1 44,0 A22,22 0 0,1 0,0 A22,22 0 0,0 -44,0 Z" fill="#dc2626"/>
        <path d="M44,0 A44,44 0 0,1 -44,0 A22,22 0 0,0 0,0 A22,22 0 0,1 44,0 Z" fill="#1d4ed8"/>
      </g>
      <g fill="#111827">
        <rect x="52" y="34" width="32" height="6" transform="rotate(-35 68 37)"/>
        <rect x="58" y="44" width="32" height="6" transform="rotate(-35 74 47)"/>
        <rect x="216" y="34" width="32" height="6" transform="rotate(35 232 37)"/>
        <rect x="210" y="44" width="32" height="6" transform="rotate(35 226 47)"/>
        <rect x="52" y="156" width="32" height="6" transform="rotate(35 68 159)"/>
        <rect x="216" y="156" width="32" height="6" transform="rotate(-35 232 159)"/>
      </g>`,
    emblem: wrapEmblem('#1e3a8a', '#dc2626', `<polygon points="${starPoints(0, 0, 30, 16, 5)}" fill="#fde047"/><circle r="10" fill="#ffffff"/>`, 'DAEHAN'),
  },
  'confederacao-peru-boliviana': {
    flag: `<rect width="300" height="200" fill="#dc2626"/>
      <g transform="translate(150,104)">
        <circle r="48" fill="none" stroke="#15803d" stroke-width="10" stroke-dasharray="14 4"/>
        <g transform="translate(0,-34) scale(0.65)">${sunMotif('#facc15', 12)}</g>
        <rect x="-30" y="-4" width="24" height="28" rx="4" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
        <rect x="6" y="-4" width="24" height="28" rx="4" fill="#15803d" stroke="#eab308" stroke-width="2"/>
      </g>`,
    emblem: wrapEmblem('#dc2626', '#15803d', sunMotif('#facc15', 16), 'PERU-BOLIVIA'),
  },
  'reino-da-sardenha': {
    flag: `${vStripes(['#15803d', '#ffffff', '#dc2626'])}
      <path d="M124,66 L176,66 L176,108 C176,128 162,140 150,144 C138,140 124,128 124,108 Z" fill="#dc2626" stroke="#1d4ed8" stroke-width="5"/>
      <rect x="145" y="68" width="10" height="72" fill="#ffffff"/>
      <rect x="126" y="96" width="48" height="10" fill="#ffffff"/>`,
    emblem: wrapEmblem('#dc2626', '#1d4ed8', crossMotif('#ffffff'), 'F.E.R.T.'),
  },
  'urss': {
    flag: `<rect width="300" height="200" fill="#dc2626"/>
      <polygon points="${starPoints(54, 34, 14, 5.5)}" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>
      <g transform="translate(54,74)" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round">
        <path d="M-10,-18 A22,22 0 1,1 -16,14"/>
        <line x1="-14" y1="14" x2="12" y2="-12"/>
        <line x1="-12" y1="-8" x2="2" y2="-20"/>
      </g>`,
    emblem: wrapEmblem('#dc2626', '#991b1b', `<polygon points="${starPoints(0, -18, 16, 6.5)}" fill="#facc15"/><circle cx="0" cy="12" r="20" fill="none" stroke="#facc15" stroke-width="4"/>`, 'CCCP'),
  },
  'iugoslavia': {
    flag: `${hStripes(['#1d4ed8', '#ffffff', '#dc2626'])}
      <polygon points="${starPoints(150, 100, 48, 19)}" fill="#dc2626" stroke="#facc15" stroke-width="4"/>`,
    emblem: wrapEmblem('#1d4ed8', '#dc2626', `<polygon points="${starPoints(0, 0, 32, 13)}" fill="#dc2626" stroke="#facc15" stroke-width="3"/>`, 'SFRJ'),
  },
  'tchecoslovaquia': {
    flag: `<rect x="0" y="0" width="300" height="100" fill="#ffffff"/>
      <rect x="0" y="100" width="300" height="100" fill="#dc2626"/>
      <polygon points="0,0 150,100 0,200" fill="#1d4ed8"/>`,
    emblem: wrapEmblem('#dc2626', '#1d4ed8', lionMotif('#ffffff'), 'PRAVDA VITEZI'),
  },
  'alemanha-oriental': {
    flag: `${hStripes(['#111827', '#dc2626', '#facc15'])}
      <circle cx="150" cy="100" r="36" fill="#dc2626" stroke="#facc15" stroke-width="6"/>
      <polygon points="150,72 134,118 140,118 150,86 160,118 166,118" fill="#facc15"/>
      <rect x="147" y="84" width="6" height="38" fill="#facc15"/>
      <rect x="139" y="84" width="22" height="7" fill="#facc15"/>`,
    emblem: wrapEmblem('#dc2626', '#111827', `<circle r="30" fill="none" stroke="#facc15" stroke-width="5"/><polygon points="0,-22 -14,18 14,18" fill="none" stroke="#facc15" stroke-width="4"/>`, 'DDR'),
  },
  'imperio-etiope': {
    flag: `${hStripes(['#15803d', '#facc15', '#dc2626'])}
      <g transform="translate(150,102) scale(1.1)">${lionMotif('#92400e')}</g>`,
    emblem: wrapEmblem('#15803d', '#dc2626', lionMotif('#facc15'), 'MOA ANBESSA'),
  },
  'imperio-japones': {
    flag: `<rect width="300" height="200" fill="#ffffff"/>
      <g transform="translate(130,100)">
        ${Array.from({ length: 16 }, (_, i) => `<polygon points="0,0 240,-20 240,20" fill="#dc2626" transform="rotate(${i * 22.5})"/>`).join('')}
        <circle r="44" fill="#dc2626"/>
      </g>`,
    emblem: wrapEmblem('#991b1b', '#450a0a', sunMotif('#facc15', 16), 'DAI NIPPON'),
  },
  'vietna-do-sul': {
    flag: `<rect width="300" height="200" fill="#facc15"/>
      <rect x="0" y="72" width="300" height="12" fill="#dc2626"/>
      <rect x="0" y="94" width="300" height="12" fill="#dc2626"/>
      <rect x="0" y="116" width="300" height="12" fill="#dc2626"/>`,
    emblem: wrapEmblem('#facc15', '#dc2626', `<rect x="-34" y="-22" width="68" height="10" fill="#dc2626"/><rect x="-34" y="-5" width="68" height="10" fill="#dc2626"/><rect x="-34" y="12" width="68" height="10" fill="#dc2626"/>`, 'VIET NAM'),
  },
  'republica-arabe-unida': {
    flag: `${hStripes(['#dc2626', '#ffffff', '#111827'])}
      <polygon points="${starPoints(112, 100, 18, 7)}" fill="#15803d"/>
      <polygon points="${starPoints(188, 100, 18, 7)}" fill="#15803d"/>`,
    emblem: wrapEmblem('#111827', '#dc2626', eagleMotif('#eab308'), 'AL-JUMHURIYYA'),
  },
  'iemen-do-sul': {
    flag: `${hStripes(['#dc2626', '#ffffff', '#111827'])}
      <polygon points="0,0 130,100 0,200" fill="#38bdf8"/>
      <polygon points="${starPoints(46, 100, 22, 9)}" fill="#dc2626"/>`,
    emblem: wrapEmblem('#38bdf8', '#dc2626', `<polygon points="${starPoints(0, 0, 28, 11)}" fill="#dc2626"/>`, 'ADEN'),
  },
};

const ids = Object.keys(FLAGS_AND_EMBLEMS);
if (ids.length !== 50) {
  throw new Error(`Expected 50 SVG entries, got ${ids.length}`);
}

for (const [id, { flag, emblem }] of Object.entries(FLAGS_AND_EMBLEMS)) {
  fs.writeFileSync(path.join(flagsDir, `${id}.svg`), wrapFlag(flag));
  fs.writeFileSync(path.join(emblemsDir, `${id}.svg`), emblem);
}

console.log(`Generated ${ids.length} historical flag SVGs and ${ids.length} historical emblem SVGs!`);
