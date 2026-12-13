import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

// Fontes: Cinzel (títulos) e EB Garamond (textos). A EB Garamond é bem mais legível
// em tamanhos pequenos que a Cormorant. O @import abaixo carrega as duas automaticamente.
const FONTE_TEXTO = "'EB Garamond', 'Cormorant Garamond', Georgia, serif";
const FONTE_TITULO = "'Cinzel', serif";
const FONTE_DECORADA = "'Cinzel Decorative', 'Cinzel', serif";

/* ============================================================
   MAPA DE PRYTHIAN (desenhado em SVG, com costa "tremida" à mão)
   ============================================================ */

// Gerador de números "aleatórios" fixos (o mapa sempre sai igual)
const aleatorio = (semente) => {
  let a = semente;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const f = (n) => n.toFixed(1);
// Converte as coordenadas "de referência" (do mapa original) para o tamanho do SVG
const P = (x, y) => [(x - 340) * 1.25 + 320, (y - 190) * 1.25 + 215];

// Divide cada trecho em pedacinhos e dá um tremor, como uma linha feita à mão
function tremer(refPts, { semente = 1, tremor = 2.2, espaco = 20, fechar = false } = {}) {
  const rnd = aleatorio(semente);
  const base = refPts.map(([x, y]) => P(x, y));
  const total = fechar ? base.length : base.length - 1;
  const out = [];
  for (let i = 0; i < total; i++) {
    const [ax, ay] = base[i];
    const [bx, by] = base[(i + 1) % base.length];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const n = Math.max(2, Math.round(len / espaco));
    out.push([ax, ay]);
    for (let k = 1; k < n; k++) {
      const t = k / n;
      const r = (rnd() - 0.5) * 2 * tremor;
      out.push([ax + dx * t + nx * r, ay + dy * t + ny * r]);
    }
  }
  if (!fechar) out.push(base[base.length - 1]);
  return out;
}

const meio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const caminhoFechado = (pts) => {
  const n = pts.length;
  const m0 = meio(pts[n - 1], pts[0]);
  let d = `M${f(m0[0])} ${f(m0[1])}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const m = meio(p, pts[(i + 1) % n]);
    d += ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + ' Z';
};

const caminhoAberto = (pts) => {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const m = meio(p, pts[i + 1]);
    d += ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  const u = pts[pts.length - 1];
  return d + ` L${f(u[0])} ${f(u[1])}`;
};

// Região = tudo que está abaixo de uma fronteira (as regiões são pintadas de cima para baixo)
const regiaoD = (topo) =>
  caminhoAberto(topo) + ` L${f(topo[topo.length - 1][0])} 1000 L${f(topo[0][0])} 1000 Z`;

// Contorno da terra (coordenadas de referência), sentido horário a partir do pico norte
const CONTORNO_REF = [
  [345, 188], [372, 198], [400, 206], [425, 218], [441, 236], [444, 256], [432, 268],
  [446, 284], [466, 300], [484, 314], [488, 324], [472, 338], [472, 360], [468, 382],
  [472, 402], [463, 424], [468, 446], [472, 470], [466, 498], [488, 508], [503, 524],
  [506, 546], [494, 566], [478, 578], [456, 586], [459, 606], [452, 626], [442, 642],
  [428, 660], [404, 676], [388, 700], [360, 716], [336, 726], [300, 732], [258, 737],
  [228, 728], [232, 704], [246, 676], [240, 652], [250, 628], [250, 604], [262, 582],
  [254, 562], [258, 544], [254, 522], [264, 508], [300, 502], [340, 500], [338, 478],
  [342, 456], [338, 438], [346, 418], [318, 408], [304, 392], [310, 370], [322, 350],
  [300, 343], [290, 335], [266, 331], [236, 327], [204, 320], [178, 302], [190, 284],
  [214, 272], [250, 267], [286, 262], [318, 260], [332, 242], [322, 224], [326, 206],
];

// Fronteiras entre as Cortes
const B1 = [[90, 268], [560, 258]];                              // Montanhas | Noturna
const B2 = [[90, 350], [560, 344]];                              // Noturna | Diurna
const B3 = [[90, 418], [330, 413], [472, 388], [560, 386]];      // Diurna | Crepuscular
const B4 = [[90, 451], [560, 447]];                              // Crepuscular | Invernal
const B5L = [[90, 505], [392, 503]];                             // Invernal | Estival
const B5R = [[392, 503], [560, 503]];                            // Invernal | Outonal
const B6 = [[392, 503], [388, 542], [385, 580]];                 // Estival | Outonal (termina na fronteira da Primaveril)
const B7 = [[90, 578], [560, 576]];                              // Estival/Outonal | Primaveril
const B8 = [[90, 626], [560, 626]];                              // Muralha

// Cores de cada região (base e "acesa" quando o mouse passa por cima) + textos
const REGIOES = {
  montanhas: {
    nome: 'Montanhas e Estepes Ilírias',
    base: '#1a1333', brilho: '#2c2254', cor: '#c4b5fd',
    texto: 'A cordilheira ao norte, onde vivem os guerreiros Illyrianos, de asas e de lâminas afiadas.',
  },
  noturna: {
    nome: 'Corte Noturna',
    base: '#2b1860', brilho: '#44269a', cor: '#c084fc',
    texto: 'Governada por Rhysand a partir de Velaris, a Cidade das Estrelas. Em suas montanhas se esconde a Corte dos Pesadelos.',
  },
  diurna: {
    nome: 'Corte Diurna',
    base: '#5b4a0f', brilho: '#8c7214', cor: '#fde047',
    texto: 'A corte da luz do sol, governada por Helion, o Mago de Feitiços.',
  },
  crepuscular: {
    nome: 'Corte Crepuscular',
    base: '#5a1f45', brilho: '#8c306c', cor: '#f0abfc',
    texto: 'A corte da aurora e da cura, governada pelo Grão-Senhor Thesan.',
  },
  invernal: {
    nome: 'Corte Invernal',
    base: '#1d4268', brilho: '#2f6ca6', cor: '#7dd3fc',
    texto: 'As terras de gelo e neve do Grão-Senhor Kallias.',
  },
  estival: {
    nome: 'Corte Estival',
    base: '#0c5a80', brilho: '#1688bc', cor: '#38bdf8',
    texto: 'O litoral ensolarado de Tarquin, com a cidade portuária de Adriata e o mar a perder de vista.',
  },
  outonal: {
    nome: 'Corte Outonal',
    base: '#7a3210', brilho: '#b64c18', cor: '#fb923c',
    texto: 'As florestas cor de fogo do Grão-Senhor Beron, onde fica a Casa da Floresta.',
  },
  primaveril: {
    nome: 'Corte Primaveril',
    base: '#17582f', brilho: '#24864c', cor: '#4ade80',
    texto: 'A corte de Tamlin, a mais próxima da Muralha e das terras mortais.',
  },
  mortais: {
    nome: 'Terras Mortais',
    base: '#34293f', brilho: '#4d3d5f', cor: '#d8b4fe',
    texto: 'Ao sul da Muralha ficam as terras dos humanos, com a vila onde Feyre cresceu.',
  },
};

// Rótulos do mapa: x,y em coordenadas de referência | l = linhas | s = tamanho da letra
const ROTULOS = [
  { k: 'montanhas', x: 386, y: 232, l: ['MONTANHAS', 'ILÍRIAS'], s: 11.5 },
  { k: 'noturna', x: 335, y: 302, l: ['CORTE', 'NOTURNA'], s: 15.5 },
  { k: 'noturna', x: 226, y: 292, l: ['VELARIS'], s: 12.5 },
  { k: 'noturna', x: 432, y: 320, l: ['CORTE DOS', 'PESADELOS'], s: 11 },
  { k: 'diurna', x: 350, y: 380, l: ['CORTE', 'DIURNA'], s: 15.5 },
  { k: 'crepuscular', x: 402, y: 424, l: ['CORTE', 'CREPUSCULAR'], s: 14.5 },
  { k: 'invernal', x: 405, y: 478, l: ['CORTE', 'INVERNAL'], s: 15 },
  { k: 'estival', x: 322, y: 541, l: ['CORTE', 'ESTIVAL'], s: 15.5 },
  { k: 'outonal', x: 444, y: 529, l: ['CORTE', 'OUTONAL'], s: 15 },
  { k: 'outonal', x: 452, y: 561, l: ['CASA DA', 'FLORESTA'], s: 10 },
  { k: 'primaveril', x: 305, y: 598, l: ['CORTE', 'PRIMAVERIL'], s: 15 },
  { k: 'mortais', x: 405, y: 608, l: ['A MURALHA'], s: 12.5 },
  { k: 'mortais', x: 345, y: 668, l: ['TERRAS MORTAIS'], s: 12 },
  { k: 'mortais', x: 300, y: 702, l: ['VILA DE FEYRE'], s: 12 },
];

// Montanhinhas desenhadas à mão (coordenadas de referência)
const MONTES = [
  [338, 222], [354, 209], [420, 222], [434, 237], [358, 247], [410, 250],
  [190, 302], [208, 312], [240, 318], [262, 322], [304, 283], [300, 320],
  [446, 292], [458, 306], [320, 382], [324, 398], [354, 432], [452, 438],
  [348, 476], [270, 520], [280, 558], [300, 554], [470, 520], [486, 542],
  [262, 597], [278, 612], [270, 650], [260, 672], [250, 700],
];

const monte = ([rx, ry], s = 1) => {
  const [x, y] = P(rx, ry);
  return (
    `M${f(x - 6 * s)} ${f(y)} L${f(x)} ${f(y - 10 * s)} L${f(x + 6 * s)} ${f(y)} ` +
    `M${f(x)} ${f(y - 10 * s)} L${f(x + 2 * s)} ${f(y)} M${f(x - 3 * s)} ${f(y - 4 * s)} L${f(x - 1 * s)} ${f(y - 1.5 * s)}`
  );
};

// Casinhas da vila de Feyre
const CASAS = [[380, 641], [391, 647], [371, 649], [403, 641], [330, 690], [345, 694]];
const casa = ([rx, ry]) => {
  const [x, y] = P(rx, ry);
  return `M${f(x - 4)} ${f(y)} L${f(x - 4)} ${f(y - 5)} L${f(x)} ${f(y - 9)} L${f(x + 4)} ${f(y - 5)} L${f(x + 4)} ${f(y)} Z`;
};

// Folha em formato de lente (Corte Invernal)
const folhaD = ([rx, ry], rot) => {
  const [x, y] = P(rx, ry);
  const a = (rot * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const pt = (px, py) => `${f(x + px * c - py * s)} ${f(y + px * s + py * c)}`;
  return `M${pt(-8, 0)} Q${pt(0, -4.5)} ${pt(8, 0)} Q${pt(0, 4.5)} ${pt(-8, 0)} Z M${pt(-8, 0)} L${pt(8, 0)}`;
};

export function MapaPrythian() {
  const [regiao, setRegiao] = useState(null);

  const g = useMemo(() => {
    const borda = (pts, semente, tremor = 2) => tremer(pts, { semente, tremor, espaco: 22 });
    const b1 = borda(B1, 11);
    const b2 = borda(B2, 12);
    const b3 = borda(B3, 13);
    const b4 = borda(B4, 14);
    const b5L = borda(B5L, 15);
    const b5R = borda(B5R, 16);
    const b5 = [...b5L, ...b5R.slice(1)];
    const div = borda(B6, 17, 1.6);
    const b7 = borda(B7, 18);
    const b8 = borda(B8, 19, 1.1);

    const ultimoR = b5R[b5R.length - 1];
    const outonalD =
      caminhoAberto(b5R) +
      ` L${f(ultimoR[0])} 1000 L${f(div[div.length - 1][0])} 1000` +
      div.slice(0, -1).reverse().map(([x, y]) => ` L${f(x)} ${f(y)}`).join('') +
      ' Z';

    return {
      silhueta: caminhoFechado(tremer(CONTORNO_REF, { semente: 7, tremor: 2.6, espaco: 18, fechar: true })),
      // ordem de pintura: de cima para baixo
      regioes: [
        { k: 'noturna', d: regiaoD(b1) },
        { k: 'diurna', d: regiaoD(b2) },
        { k: 'crepuscular', d: regiaoD(b3) },
        { k: 'invernal', d: regiaoD(b4) },
        { k: 'estival', d: regiaoD(b5) },
        { k: 'outonal', d: outonalD },
        { k: 'primaveril', d: regiaoD(b7) },
        { k: 'mortais', d: regiaoD(b8) },
      ],
      bordas: [b1, b2, b3, b4, b5, b7].map(caminhoAberto).concat([caminhoAberto(div)]),
      muralha: caminhoAberto(b8),
    };
  }, []);

  const info = regiao ? REGIOES[regiao] : null;

  const estiloRotulo = (s, ativo) => ({
    fontFamily: FONTE_TITULO,
    fontWeight: 700,
    fontSize: s,
    letterSpacing: s * 0.07,
    fill: ativo ? '#ffffff' : '#f5e9ff',
    paintOrder: 'stroke',
    stroke: '#0b0618',
    strokeWidth: 3.4,
    strokeLinejoin: 'round',
    pointerEvents: 'none',
    transition: 'fill 0.25s',
  });

  const handlers = (k) => ({
    onMouseEnter: () => setRegiao(k),
    onMouseLeave: () => setRegiao(null),
    onClick: () => setRegiao(k),
  });

  const [sx, sy] = P(392, 360); // sol da Corte Diurna

  return (
    <div>
      <svg
        viewBox="0 0 640 930"
        width="100%"
        role="img"
        aria-label="Mapa de Prythian, com as sete Cortes, a Muralha e as terras mortais"
        style={{ display: 'block', maxWidth: '700px', margin: '0 auto', overflow: 'visible' }}
      >
        <defs>
          <clipPath id="mapa-terra">
            <path d={g.silhueta} />
          </clipPath>
          <radialGradient id="mapa-aura">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0.28" />
            <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
          </radialGradient>
          <path id="mapa-arco" d="M60 215 Q320 90 580 190" />
          <path id="mapa-arco-sup" d="M60 169 Q320 44 580 144" />
        </defs>

        {/* Aura atrás do mapa */}
        <ellipse cx="320" cy="560" rx="300" ry="380" fill="url(#mapa-aura)" />

        {/* ===== FAIXA COM O TÍTULO ===== */}
        <g fill="none" strokeLinecap="butt">
          <use href="#mapa-arco" stroke="#e9d5ff" strokeWidth="60" />
          <use href="#mapa-arco" stroke="#24104d" strokeWidth="56" />
          <path d="M58 218 Q20 205 22 178 Q24 160 42 168 Q54 176 44 186" stroke="#e9d5ff" strokeWidth="2" strokeLinecap="round" />
          <path d="M582 193 Q620 200 618 226 Q614 244 596 236 Q584 228 594 220" stroke="#e9d5ff" strokeWidth="2" strokeLinecap="round" />
        </g>
        <text style={{ fontFamily: FONTE_TITULO, fontSize: 15, letterSpacing: 4, fill: '#d8b4fe', fontWeight: 600 }}>
          <textPath href="#mapa-arco-sup" startOffset="50%" textAnchor="middle">AS TERRAS FEÉRICAS DE</textPath>
        </text>
        <text style={{ fontFamily: FONTE_DECORADA, fontSize: 42, letterSpacing: 5, fill: '#ffffff', fontWeight: 700 }}>
          <textPath href="#mapa-arco" startOffset="50%" textAnchor="middle"><tspan dy="14">PRYTHIAN</tspan></textPath>
        </text>

        {/* ===== TERRA ===== */}
        <g clipPath="url(#mapa-terra)">
          <rect x="0" y="0" width="640" height="1000" fill={regiao === 'montanhas' ? REGIOES.montanhas.brilho : REGIOES.montanhas.base} style={{ transition: 'fill 0.25s', cursor: 'pointer' }} {...handlers('montanhas')} />
          {g.regioes.map((r) => (
            <path
              key={r.k}
              d={r.d}
              fill={regiao === r.k ? REGIOES[r.k].brilho : REGIOES[r.k].base}
              style={{ transition: 'fill 0.25s', cursor: 'pointer' }}
              {...handlers(r.k)}
            />
          ))}

          {/* Fronteiras entre as Cortes */}
          <g fill="none" stroke="#e9d5ff" strokeWidth="1.7" strokeLinecap="round" opacity="0.9" pointerEvents="none">
            {g.bordas.map((d, i) => <path key={i} d={d} />)}
          </g>

          {/* Pontilhado de sombra junto à costa */}
          <path d={g.silhueta} fill="none" stroke="#c4b5fd" strokeWidth="14" strokeDasharray="1.2 4.5" opacity="0.35" pointerEvents="none" />

          {/* Montanhinhas */}
          <g fill="none" stroke="#e9d5ff" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" pointerEvents="none">
            {MONTES.map((m, i) => <path key={i} d={monte(m, i % 3 === 0 ? 1.15 : 0.9)} />)}
          </g>

          {/* Vila de Feyre */}
          <g fill="#241238" stroke="#e9d5ff" strokeWidth="0.9" strokeLinejoin="round" pointerEvents="none">
            {CASAS.map((c, i) => <path key={i} d={casa(c)} />)}
          </g>

          {/* Folhas (Corte Invernal) */}
          <g fill="#7dd3fc" fillOpacity="0.35" stroke="#e0f2fe" strokeWidth="0.9" strokeLinejoin="round" pointerEvents="none">
            <path d={folhaD([352, 488], -35)} />
            <path d={folhaD([456, 468], 35)} />
          </g>
        </g>

        {/* Contorno da terra (traço de tinta) */}
        <path d={g.silhueta} fill="none" stroke="#f5e9ff" strokeWidth="2.4" strokeLinejoin="round" pointerEvents="none" style={{ filter: 'drop-shadow(0 0 6px rgba(192,132,252,0.7))' }} />

        {/* A Muralha (barreira mágica) */}
        <g clipPath="url(#mapa-terra)" fill="none" pointerEvents="none">
          <motion.path
            d={g.muralha}
            stroke="#a855f7"
            strokeWidth="9"
            opacity="0.35"
            animate={{ opacity: [0.2, 0.55, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d={g.muralha} stroke="#f5e9ff" strokeWidth="3.4" />
          <path d={g.muralha} stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="3 4" />
        </g>

        {/* Sol da Corte Diurna */}
        <g stroke="#fde047" strokeWidth="1.4" strokeLinecap="round" fill="#fef08a" pointerEvents="none">
          <circle cx={sx} cy={sy} r="4.5" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return <path key={i} d={`M${f(sx + Math.cos(a) * 7)} ${f(sy + Math.sin(a) * 7)} L${f(sx + Math.cos(a) * 11)} ${f(sy + Math.sin(a) * 11)}`} fill="none" />;
          })}
        </g>

        {/* Losangos de Velaris e da Corte dos Pesadelos */}
        {[[268, 304], [377, 309]].map(([rx, ry], i) => {
          const [x, y] = P(rx, ry);
          return <path key={i} d={`M${f(x)} ${f(y - 6)} L${f(x + 4.5)} ${f(y)} L${f(x)} ${f(y + 6)} L${f(x - 4.5)} ${f(y)} Z`} fill="#e9d5ff" stroke="#0b0618" strokeWidth="1" pointerEvents="none" />;
        })}

        {/* Rótulos */}
        {ROTULOS.map((r, i) => {
          const [x, y] = P(r.x, r.y);
          const yy = y - (r.l.length - 1) * 0.55 * r.s + 0.35 * r.s;
          return (
            <text key={i} x={f(x)} y={f(yy)} textAnchor="middle" style={estiloRotulo(r.s, regiao === r.k)}>
              {r.l.map((linha, j) => (
                <tspan key={j} x={f(x)} dy={j === 0 ? 0 : `${r.s * 1.1}`}>{linha}</tspan>
              ))}
            </text>
          );
        })}

        {/* Rosa dos ventos */}
        <g transform="translate(565 845)" pointerEvents="none">
          <circle r="30" fill="none" stroke="#c4b5fd" strokeWidth="1" opacity="0.7" />
          <circle r="25" fill="none" stroke="#c4b5fd" strokeWidth="0.6" strokeDasharray="1.5 3" opacity="0.7" />
          <path d="M0 -28 Q0 0 10 0 Q0 0 0 28 Q0 0 -10 0 Q0 0 0 -28 Z" fill="#f5e9ff" />
          <path d="M-28 0 Q0 0 0 -8 Q0 0 28 0 Q0 0 0 8 Q0 0 -28 0 Z" fill="#c4b5fd" opacity="0.8" />
          <text y="-36" textAnchor="middle" style={{ fontFamily: FONTE_TITULO, fontSize: 14, fontWeight: 700, fill: '#f5e9ff' }}>N</text>
        </g>
      </svg>

      {/* Painel de informações da região */}
      <div
        style={{
          marginTop: '24px',
          minHeight: '110px',
          maxWidth: '700px',
          marginLeft: 'auto',
          marginRight: 'auto',
          textAlign: 'center',
          padding: '20px 28px',
          borderRadius: '14px',
          background: 'rgba(10, 6, 26, 0.7)',
          border: `1px solid ${info ? info.cor : 'rgba(192, 132, 252, 0.3)'}`,
          boxShadow: info ? `0 0 28px ${info.cor}55` : 'none',
          transition: 'border-color 0.25s, box-shadow 0.25s',
        }}
      >
        {info ? (
          <>
            <div style={{ fontFamily: FONTE_TITULO, fontSize: '19px', letterSpacing: '3px', color: info.cor, fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
              ✦ {info.nome} ✦
            </div>
            <p style={{ margin: 0, fontFamily: FONTE_TEXTO, fontSize: '19px', lineHeight: '1.65', color: 'rgba(243, 232, 255, 0.95)', fontWeight: 500 }}>
              {info.texto}
            </p>
          </>
        ) : (
          <p style={{ margin: 0, paddingTop: '22px', fontFamily: FONTE_TEXTO, fontSize: '19px', fontStyle: 'italic', color: 'rgba(233, 213, 255, 0.8)' }}>
            Passe o mouse (ou toque) sobre uma Corte para descobrir o seu segredo.
          </p>
        )}
      </div>
    </div>
  );
}

// Textos da página "Universo" (edite aqui os capítulos da história)
const HISTORIA_PRYTHIAN = [
  { titulo: "ANTES DA MURALHA", texto: "Antes que qualquer barreira mágica cortasse o mapa, Prythian, o continente e a ilha de Hybern formavam um único território. Há quinhentos anos, o abuso de muitos feéricos que mantinham mortais escravizados acendeu uma revolta humana que dividiu até os próprios imortais: parte escolheu apoiar a liberdade dos humanos, enquanto outra seguiu fiel aos lealistas de Hybern. A guerra só terminou com o Tratado, que proibiu a escravidão, partiu o Livro dos Sopros ao meio para trancar o alcance do Caldeirão e levantou uma Muralha invisível entre o sul humano e o norte feérico, dividido nas sete cortes: Primaveril, Estival, Outonal, Invernal, Diurna, Crepuscular e Noturna." },
  { titulo: "O DOMÍNIO DE AMARANTHA", texto: "Esse equilíbrio resistiu por quase cinco séculos, até Amarantha enganar os sete Grão-Senhores em Sob a Montanha, conter sua magia com veneno de freixo e governar pelo pavor durante quarenta e nove anos. O domínio dela ruiu quando a caçadora humana Feyre atravessou a divisa, superou as provas impostas pela tirana e pagou com a própria vida para soltar Prythian — voltando como Grã-Feérica depois de receber uma fagulha de poder de cada um dos sete governantes." },
  { titulo: "A GUERRA CONTRA HYBERN", texto: "A trégua mal teve tempo de respirar. O Rei de Hybern voltou a reunir o Caldeirão, lançou Nestha e Elain Archeron nele à força e partiu a Muralha que mantinha os dois lados separados. Diante da invasão, as sete cortes deixaram velhas rivalidades de lado e marcharam junto de forças mortais e aladas até derrubar o monarca, em uma vitória marcada pela queda do rei invasor, pelo sacrifício e retorno de Amren e pela ressurreição de Rhysand." },
  { titulo: "A PAZ INSTÁVEL", texto: "Por volta de um ano após a batalha final, em Corte de Chamas Prateadas, o mundo tenta se firmar em uma paz instável e sem fronteira mágica. Enquanto Velaris retoma o fôlego e a Corte Noturna acompanha movimentações perigosas ligadas a rainhas mortais, Briallyn, aos Tesouros Nefastos e ao nome distante de Koschei, outra virada acontece longe dos tronos: ao lado de Cassian, Gwyn e Emerie, Nestha encara as próprias feridas e ajuda a reacender a antiga ordem das Valquírias no cume de Ramiel." },
];

const NUMERAIS_CAPITULOS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/* ============================================================
   PÁGINA DO UNIVERSO
   ============================================================ */

export function Universo({ onNavigate }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  // Céu de brilhos do fundo
  const [estrelas, setEstrelas] = useState([]);
  useEffect(() => {
    setEstrelas(
      Array.from({ length: 150 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.6 + 0.7,
        duration: Math.random() * 3 + 1.6,
        delay: Math.random() * 4,
        cor: i % 5 === 0 ? '#d8b4fe' : i % 7 === 0 ? '#fde68a' : '#ffffff',
      }))
    );
  }, []);

  // Brilhos grandes de 4 pontas
  const brilhosGrandes = [
    { top: '9%', left: '7%', s: 26, d: 3.2 }, { top: '16%', left: '90%', s: 20, d: 4.1 },
    { top: '34%', left: '4%', s: 16, d: 2.8 }, { top: '48%', left: '94%', s: 28, d: 3.6 },
    { top: '63%', left: '9%', s: 22, d: 4.4 }, { top: '77%', left: '91%', s: 18, d: 3.0 },
    { top: '88%', left: '5%', s: 24, d: 3.8 }, { top: '27%', left: '48%', s: 14, d: 2.6 },
  ];

  const cartao = {
    background: 'rgba(15, 10, 36, 0.62)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    border: '1px solid rgba(139, 92, 246, 0.35)',
    borderRadius: '16px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
  };

  const textoCorpo = {
    fontFamily: FONTE_TEXTO,
    fontSize: '19px',
    lineHeight: '1.85',
    color: 'rgba(243, 232, 255, 0.95)',
    fontWeight: 500,
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: 'radial-gradient(circle at 50% 0%, #1b0f3a 0%, #0a0620 55%, #020108 100%)',
        color: '#f3e8ff',
        fontFamily: FONTE_TEXTO,
        boxSizing: 'border-box',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        @keyframes universoCintilar {
          0%, 100% { transform: scale(0.8); opacity: 0.25; }
          50% { transform: scale(1.7); opacity: 1; }
        }
        @keyframes universoBrilhoGrande {
          0%, 100% { transform: scale(0.7) rotate(0deg); opacity: 0.35; }
          50% { transform: scale(1.15) rotate(45deg); opacity: 1; }
        }
        @keyframes universoAura {
          0%, 100% { opacity: 0.55; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.06); }
        }
      `}</style>

      {/* ===== FUNDO COM BRILHOS (fica parado enquanto a página rola) ===== */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-8%', width: '560px', height: '560px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.28) 0%, transparent 70%)', filter: 'blur(50px)', animation: 'universoAura 6s infinite ease-in-out' }} />
        <div style={{ position: 'absolute', bottom: '-12%', right: '-8%', width: '620px', height: '620px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.26) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'universoAura 7.5s infinite ease-in-out' }} />

        {estrelas.map((s) => (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.cor,
              borderRadius: '50%',
              boxShadow: `0 0 ${s.size * 4}px ${s.cor}`,
              animation: `universoCintilar ${s.duration}s infinite ease-in-out`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        {brilhosGrandes.map((b, i) => (
          <svg
            key={i}
            width={b.s}
            height={b.s}
            viewBox="0 0 24 24"
            style={{
              position: 'absolute',
              top: b.top,
              left: b.left,
              animation: `universoBrilhoGrande ${b.d}s infinite ease-in-out`,
              animationDelay: `${i * 0.45}s`,
              filter: 'drop-shadow(0 0 6px rgba(233,213,255,0.9))',
            }}
          >
            <path d="M12 0 Q12 12 24 12 Q12 12 12 24 Q12 12 0 12 Q12 12 12 0Z" fill="#f5e9ff" />
          </svg>
        ))}
      </div>

      {/* ===== ÁREA QUE ROLA ===== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          zIndex: 1,
        }}
      >
        {/* HEADER FIXO */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '24px 64px',
            background: 'rgba(6, 4, 18, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(168, 85, 247, 0.25)',
          }}
        >
          <nav
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '36px',
              fontSize: '13px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: FONTE_TITULO,
              fontWeight: '600',
            }}
          >
            <span onClick={() => onNavigate?.('cortes')} style={{ cursor: 'pointer', color: 'rgba(233, 213, 255, 0.8)' }}>
              CORTES
            </span>
            <span onClick={() => onNavigate?.('personagens')} style={{ cursor: 'pointer', color: 'rgba(233, 213, 255, 0.8)' }}>
              PERSONAGENS
            </span>
            <span style={{ cursor: 'pointer', color: '#ffffff', borderBottom: '2px solid #a855f7', paddingBottom: '2px' }}>
              UNIVERSO
            </span>
          </nav>

          <span
            onClick={() => onNavigate?.('welcome')}
            style={{
              fontSize: '14px',
              letterSpacing: '2px',
              color: '#ffffff',
              cursor: 'pointer',
              fontFamily: FONTE_TITULO,
              textTransform: 'uppercase',
              fontWeight: '700',
              borderBottom: '1px solid rgba(255, 255, 255, 0.6)',
              paddingBottom: '2px',
            }}
          >
            Início
          </span>
        </header>

        {/* CONTAINER PRINCIPAL DOS BLOCOS */}
        <div
          style={{
            maxWidth: '1150px',
            margin: '0 auto',
            padding: '60px 32px 120px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '80px',
          }}
        >
          {/* ===== ABERTURA ===== */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{
              position: 'relative',
              minHeight: '55vh',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '60px 40px',
              border: '1px solid rgba(168, 85, 247, 0.4)',
              background: 'linear-gradient(135deg, rgba(24, 15, 54, 0.55) 0%, rgba(9, 6, 24, 0.75) 100%)',
              backdropFilter: 'blur(6px)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
            }}
          >
            <div style={{ position: 'absolute', top: '16px', left: '16px', width: '40px', height: '40px', borderTop: '2px solid #c084fc', borderLeft: '2px solid #c084fc', opacity: 0.7 }} />
            <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '40px', height: '40px', borderBottom: '2px solid #c084fc', borderRight: '2px solid #c084fc', opacity: 0.7 }} />

            <span style={{ fontSize: '14px', letterSpacing: '5px', textTransform: 'uppercase', color: '#d8b4fe', fontFamily: FONTE_TITULO, fontWeight: '700', marginBottom: '20px' }}>
              ✦ ARQUIVOS ANCESTRAIS & FOLCLORE ✦
            </span>

            <div
              style={{
                background: 'rgba(139, 92, 246, 0.2)',
                border: '1px solid rgba(192, 132, 252, 0.55)',
                borderRadius: '50px',
                padding: '18px 54px',
                marginBottom: '24px',
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)',
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontSize: 'clamp(32px, 5vw, 56px)',
                  fontFamily: FONTE_DECORADA,
                  letterSpacing: '4px',
                  color: '#ffffff',
                  textShadow: '0 4px 20px rgba(0,0,0,0.9)',
                }}
              >
                O UNIVERSO DE PRYTHIAN
              </h1>
            </div>

            <p style={{ ...textoCorpo, maxWidth: '740px', fontSize: '21px', lineHeight: '1.75', margin: 0 }}>
              Da geografia dividida pela Muralha às raízes profundas na mitologia eslava, nórdica e celta que moldaram os Grão-Feéricos e as criaturas das sombras.
            </p>
          </motion.section>

          {/* ===== A HISTÓRIA DE PRYTHIAN ===== */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              style={{
                background: 'rgba(88, 28, 135, 0.5)',
                border: '1px solid rgba(192, 132, 252, 0.45)',
                borderRadius: '14px',
                padding: '16px 32px',
                textAlign: 'center',
              }}
            >
              <h2 style={{ margin: 0, fontFamily: FONTE_TITULO, fontSize: '23px', letterSpacing: '3px', color: '#ffffff' }}>
                A HISTÓRIA DE PRYTHIAN
              </h2>
            </motion.div>

            {HISTORIA_PRYTHIAN.map((cap, i) => (
              <motion.div
                key={cap.titulo}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                style={{ ...cartao, padding: '40px 52px', position: 'relative' }}
              >
                <div style={{ fontFamily: FONTE_TITULO, fontSize: '12px', letterSpacing: '4px', color: '#c084fc', fontWeight: 700, marginBottom: '8px' }}>
                  ✦ CAPÍTULO {NUMERAIS_CAPITULOS[i]}
                </div>
                <h3 style={{ margin: '0 0 18px 0', fontFamily: FONTE_TITULO, fontSize: '23px', letterSpacing: '3px', color: '#ffffff' }}>
                  {cap.titulo}
                </h3>
                <p style={{ ...textoCorpo, fontSize: '19.5px', lineHeight: '1.9', margin: 0 }}>
                  {cap.texto}
                </p>
              </motion.div>
            ))}
          </section>

          {/* ===== RAÍZES MITOLÓGICAS ===== */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <div
              style={{
                background: 'rgba(88, 28, 135, 0.5)',
                border: '1px solid rgba(192, 132, 252, 0.45)',
                borderRadius: '14px',
                padding: '16px 32px',
                textAlign: 'center',
              }}
            >
              <h2 style={{ margin: 0, fontFamily: FONTE_TITULO, fontSize: '23px', letterSpacing: '3px', color: '#ffffff' }}>
                RAÍZES MITOLÓGICAS: CONTOS ESLAVOS & NÓRDICOS
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
              <div style={{ ...cartao, padding: '36px' }}>
                <h3 style={{ fontFamily: FONTE_TITULO, fontSize: '19px', color: '#d8b4fe', letterSpacing: '2px', marginTop: 0, marginBottom: '16px' }}>
                  ✦ O FOLCLORE ESLAVO
                </h3>
                <p style={{ ...textoCorpo, fontSize: '18.5px', lineHeight: '1.8', margin: 0 }}>
                  A figura de <strong style={{ color: '#ffffff' }}>Koschei, o Imortal</strong> — o feiticeiro ancestral que esconde a sua alma fora do próprio corpo para escapar à morte — é a inspiração direta para o antagonista das terras do continente. Além dele, criaturas como as <em>Vila</em> (ninfas guerreiras e tempestuosas) e a atmosfera sombria das florestas encantadas ecoam os contos tradicionais da Europa Oriental, onde a beleza e o perigo letal caminham lado a lado.
                </p>
              </div>

              <div style={{ ...cartao, padding: '36px' }}>
                <h3 style={{ fontFamily: FONTE_TITULO, fontSize: '19px', color: '#38bdf8', letterSpacing: '2px', marginTop: 0, marginBottom: '16px' }}>
                  ✦ A MITOLOGIA NÓRDICA
                </h3>
                <p style={{ ...textoCorpo, fontSize: '18.5px', lineHeight: '1.8', margin: 0 }}>
                  As <strong style={{ color: '#ffffff' }}>Valquírias</strong> — guerreiras lendárias que decidiam o destino nos campos de batalha e foram renascidas através da disciplina e irmandade de Nestha, Gwyn e Emerie — bebem diretamente das sagas nórdicas. O conceito do <strong style={{ color: '#ffffff' }}>Caldeirão</strong> (ecoando o caldeirão mágico da renovação e da criação) e as profecias tecidas por entidades antigas refletem a visão nórdica do destino inevitável (<em>Wyrd</em>).
                </p>
              </div>
            </div>
          </motion.section>

          {/* ===== MAPA DE PRYTHIAN ===== */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <div
              style={{
                background: 'rgba(88, 28, 135, 0.5)',
                border: '1px solid rgba(192, 132, 252, 0.45)',
                borderRadius: '14px',
                padding: '16px 32px',
                textAlign: 'center',
              }}
            >
              <h2 style={{ margin: 0, fontFamily: FONTE_TITULO, fontSize: '23px', letterSpacing: '3px', color: '#ffffff' }}>
                O MAPA DE PRYTHIAN
              </h2>
            </div>

            <div style={{ ...cartao, padding: '40px 28px 32px 28px' }}>
              <p style={{ ...textoCorpo, textAlign: 'center', maxWidth: '720px', margin: '0 auto 28px auto' }}>
                Do gelo do Inverno às praias do Verão, atravessando as montanhas ilírias até a Muralha que protege os mortais. Explore as Cortes tocando em cada uma delas.
              </p>
              <MapaPrythian />
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
