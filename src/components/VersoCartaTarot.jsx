import React from 'react';



const PRATA = '#d9cff5';
const JANELA = 'M22 70 Q22 24 113.5 20 Q205 24 205 70 L205 270 Q205 316 113.5 322 Q22 316 22 270 Z';

// ---------- funcoes auxiliares ----------
const estrela = (x, y, R) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 8;
    const raio = i % 2 ? R * 0.28 : i % 4 === 0 ? R : R * 0.62;
    return `${x + raio * Math.cos(a)},${y + raio * Math.sin(a)}`;
  }).join(' ');

const lua = (cx, cy, R, off, r2) => {
  const a = (R * R - r2 * r2 + off * off) / (2 * off);
  const h = Math.sqrt(R * R - a * a);
  const ix = cx + a;
  return `M${ix} ${cy - h}A${R} ${R} 0 ${a > 0 ? 1 : 0} 0 ${ix} ${cy + h}A${r2} ${r2} 0 ${ix < cx + off ? 1 : 0} 1 ${ix} ${cy - h}Z`;
};

const polar = (cx, cy, r, a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;

// ---------- dados do desenho ----------
const sorteio = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

const ESTRELAS = Array.from({ length: 80 }, () => ({
  x: 26 + sorteio() * 175,
  y: 24 + sorteio() * 292,
  r: [0.35, 0.5, 0.7, 0.9][Math.floor(sorteio() * 4)],
  o: 0.35 + sorteio() * 0.6,
}));

const MODELOS_RUNA = [
  [[2, 0, 2, 6], [2, 1, 4, 3]],
  [[2, 0, 2, 6], [0, 2, 2, 4], [2, 4, 4, 2]],
  [[0, 0, 2, 3], [2, 3, 4, 0], [2, 3, 2, 6]],
  [[1, 0, 1, 6], [1, 1, 4, 3], [1, 5, 4, 3]],
  [[0, 6, 2, 0], [2, 0, 4, 6], [0.8, 3.5, 3.2, 3.5]],
  [[2, 0, 2, 6], [0, 0, 4, 2], [0, 6, 4, 4]],
  [[0, 0, 4, 6], [4, 0, 0, 6]],
  [[2, 0, 0, 3], [2, 0, 4, 3], [2, 3, 2, 6]],
];
const runa = (x, y, k) =>
  MODELOS_RUNA[k % 8].map(([a, b, c, d]) => `M${x + a * 0.8} ${y + b * 0.8}L${x + c * 0.8} ${y + d * 0.8}`).join('');
const RUNAS = [
  ...Array.from({ length: 17 }, (_, i) => runa(57.5 + i * 7.4, 8.2, i * 3 + 1)),
  ...Array.from({ length: 17 }, (_, i) => runa(57.5 + i * 7.4, 325.5, i * 5 + 2)),
  ...Array.from({ length: 15 }, (_, j) => runa(9.5, 84 + j * 12, j * 3 + 4)),
  ...Array.from({ length: 15 }, (_, j) => runa(213.5, 84 + j * 12, j * 7 + 1)),
].join(' ');

const MARCAS = Array.from({ length: 48 }, (_, i) => {
  const a = (i * Math.PI) / 24;
  return `M${polar(100, 172, 50, a)}L${polar(100, 172, i % 2 ? 52.5 : 54.5, a)}`;
}).join(' ');

const RAIOS = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8;
  return `M${polar(100, 172, 17, a)}L${polar(100, 172, i % 2 ? 24 : 30, a)}`;
}).join(' ');

const RAIOS_LUA = Array.from({ length: 20 }, (_, i) => {
  const a = (i * Math.PI) / 10;
  return `M${polar(100, 52, 22, a)}L${polar(100, 52, i % 2 ? 26 : 29, a)}`;
}).join(' ');

const triangulo = (rot) =>
  [0, 1, 2].map((k) => polar(100, 172, 46, rot + (k * 2 * Math.PI) / 3).replace(' ', ',')).join(' ');

const CONSTELACOES = [
  [[40, 100], [58, 92], [74, 104], [66, 122], [48, 126]],
  [[58, 92], [54, 76]],
  [[160, 96], [142, 90], [128, 102], [136, 120], [152, 124]],
  [[142, 90], [146, 74]],
  [[40, 214], [56, 226], [52, 244], [72, 236], [80, 252]],
  [[164, 210], [146, 222], [150, 240], [130, 232], [122, 250]],
];

// x, y, rotacao, escala
const CRISTAIS = [
  [40, 268, -12, 1.5], [160, 262, 14, 1.6], [28, 196, -20, 0.85], [173, 214, 18, 0.75],
  [62, 298, 10, 1], [140, 300, -10, 0.95], [34, 122, 15, 0.7], [168, 112, -18, 0.7],
  [152, 142, 8, 0.5], [48, 232, -8, 0.6], [114, 288, 6, 0.55],
];

// x, y, tamanho, atraso
const BRILHOS = [
  [44, 60, 3.4, 0], [158, 70, 3, 0.9], [100, 292, 6.5, 0.4], [24, 150, 3.6, 1.5],
  [178, 172, 3.8, 0.6], [70, 40, 2.4, 1.2], [132, 38, 2.4, 2.1], [52, 196, 2.6, 1.8],
  [150, 196, 2.6, 0.3], [88, 310, 2.4, 1.1], [118, 314, 2.2, 1.9],
];
// ---------- componente ----------
export function VersoCartaTarot({ corBorda = '#c084fc', largura = '100%', altura = '100%' }) {
  const idBrilho = 'vBrilho' + String(corBorda).replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg width={largura} height={altura} viewBox="0 0 227 340" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <linearGradient id="vFundo" x1="113.5" y1="0" x2="113.5" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2a0f5c" /><stop offset=".45" stopColor="#3b1485" /><stop offset=".8" stopColor="#4c1d95" /><stop offset="1" stopColor="#5b21b6" />
        </linearGradient>
        <radialGradient id="vLuz" cx="113.5" cy="52" r="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c084fc" stopOpacity=".55" /><stop offset="1" stopColor="#c084fc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vNevoa" cx="113.5" cy="320" r="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e9d5ff" stopOpacity=".75" /><stop offset=".55" stopColor="#a78bfa" stopOpacity=".32" /><stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vLua" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#d8c8ff" /><stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="vCristalA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9d5ff" /><stop offset="1" stopColor="#9f67f5" />
        </linearGradient>
        <linearGradient id="vCristalB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4a5fb" /><stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
        <radialGradient id={idBrilho} cx="113.5" cy="175" r="165" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={corBorda} stopOpacity=".34" /><stop offset=".6" stopColor={corBorda} stopOpacity=".12" /><stop offset="1" stopColor={corBorda} stopOpacity="0" />
        </radialGradient>
        <clipPath id="vJanela"><path d={JANELA} /></clipPath>
        <filter id="vBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter>
        <filter id="vGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <path id="brilho4" d="M0 -1 C.12 -.25 .25 -.12 1 0 C.25 .12 .12 .25 0 1 C-.12 .25 -.25 .12 -1 0 C-.25 -.12 -.12 -.25 0 -1Z" />
        <g id="cristal" stroke="#2e1065" strokeWidth=".7" strokeLinejoin="round">
          <polygon points="0,-18 6,-11 6,10 0,17 -6,10 -6,-11" fill="url(#vCristalB)" />
          <polygon points="0,-18 0,17 6,10 6,-11" fill="url(#vCristalA)" />
          <path d="M-6 -11L0 -4L6 -11M0 -4L0 17" stroke="#f5ecff" strokeWidth=".5" strokeOpacity=".7" />
        </g>
      </defs>
            {/* FUNDO */}
      <rect width="227" height="340" rx="16" fill="url(#vFundo)" />

      {/* CONTEUDO DENTRO DA JANELA */}
      <g clipPath="url(#vJanela)">
        <rect width="227" height="340" fill="url(#vLuz)" />
        {ESTRELAS.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r={e.r} fill={i % 3 ? '#ffffff' : '#e9d5ff'} fillOpacity={e.o} />
        ))}
        <path d="M10 340 C30 290 60 300 113.5 282 C167 300 197 290 217 340 Z" fill="url(#vNevoa)" filter="url(#vBlur)" />

        <g transform="translate(13.5 0)">
          {/* nevoa em fios */}
          <g filter="url(#vBlur)" stroke="#d8c8ff" strokeLinecap="round" strokeOpacity=".5" strokeWidth="3.2">
            <path d="M28 306 C46 284 36 266 52 248" />
            <path d="M172 306 C154 284 164 266 148 250" />
            <path d="M70 318 C84 300 76 288 92 276" />
            <path d="M130 318 C116 300 124 288 108 276" />
          </g>

          {/* constelacoes */}
          {CONSTELACOES.map((c, i) => (
            <g key={i}>
              <path d={'M' + c.map(([x, y]) => `${x} ${y}`).join('L')} stroke={PRATA} strokeWidth=".5" strokeOpacity=".65" />
              {c.map(([x, y], k) => (
                <g key={k}>
                  <circle cx={x} cy={y} r={k % 2 ? 1.2 : 1.9} fill="#ffffff" />
                  <circle cx={x} cy={y} r={k % 2 ? 3.1 : 4.9} fill="#e9d5ff" fillOpacity=".18" />
                </g>
              ))}
            </g>
          ))}

          {/* astrolabio */}
          <g stroke={PRATA} strokeLinecap="round" strokeLinejoin="round">
            <path d="M100 18L100 24M100 74L100 80M100 266L100 272" strokeWidth=".7" />
            <path d="M36 172L164 172M100 106L100 238" strokeWidth=".5" strokeOpacity=".7" />
            <circle cx="100" cy="172" r="64" strokeWidth=".9" />
            <circle cx="100" cy="172" r="56" strokeWidth=".5" strokeOpacity=".7" />
            <circle cx="100" cy="172" r="50" strokeWidth=".7" />
            <circle cx="100" cy="172" r="38" strokeWidth=".7" />
            <path d={MARCAS} strokeWidth=".45" />
            <polygon points={triangulo(-Math.PI / 2)} strokeWidth=".8" />
            <polygon points={triangulo(Math.PI / 2)} strokeWidth=".8" />
            <path d={RAIOS} strokeWidth=".6" strokeOpacity=".9" />
            <path d={RAIOS_LUA} strokeWidth=".5" strokeOpacity=".8" />
            <path d="M30 172 Q46 154 62 172 Q46 190 30 172Z" strokeWidth=".8" />
            <path d="M170 172 Q154 154 138 172 Q154 190 170 172Z" strokeWidth=".8" />
            {[46, 154].map((x) => <circle key={x} cx={x} cy="172" r="5" strokeWidth=".7" />)}
            {[84, 99, 245, 260].map((y) => <circle key={y} cx="100" cy={y} r="10" strokeWidth=".7" />)}
          </g>
          {Array.from({ length: 12 }, (_, i) => {
            const [x, y] = polar(100, 172, 58.5, (i * Math.PI) / 6 - Math.PI / 2).split(' ');
            return <circle key={i} cx={x} cy={y} r="1.5" fill={PRATA} fillOpacity=".9" />;
          })}

          {/* lua e estrela do centro */}
          <path d={lua(96, 172, 14, 4.5, 12.5)} fill="url(#vLua)" stroke="#2a0f5c" strokeWidth=".5" />
          <polygon points={estrela(104, 172, 9)} fill="#ffffff" filter="url(#vGlow)" />

          {/* luas pequenas da espinha */}
          {[84, 99, 245, 260].map((y) => (
            <g key={y}>
              <path d={lua(98, y, 6.5, 2.2, 5.6)} fill="url(#vLua)" />
              <circle cx="102" cy={y} r="1.1" fill="#ffffff" />
            </g>
          ))}

          {/* lua grande do topo */}
          <path d={lua(97, 52, 18, 6, 17)} fill="url(#vLua)" stroke={PRATA} strokeWidth=".6" filter="url(#vGlow)" />
          <polygon points={estrela(105, 52, 10)} fill="#ffffff" filter="url(#vGlow)" />

          {/* cristais */}
          {CRISTAIS.map(([x, y, r, s], i) => (
            <use key={i} href="#cristal" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
          ))}

          {/* estrela da base e brilhos piscando */}
          <polygon points={estrela(100, 292, 9)} fill="#ffffff" filter="url(#vGlow)" />
          {BRILHOS.map(([x, y, s, d], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <use href="#brilho4" fill="#ffffff">
                <animate attributeName="opacity" values=".25;1;.25" dur={`${2.4 + i * 0.23}s`} begin={`${d}s`} repeatCount="indefinite" />
              </use>
            </g>
          ))}
        </g>
      </g>

      {/* MOLDURA */}
      <rect x="4" y="4" width="219" height="332" rx="9" stroke={PRATA} strokeWidth="1.5" />
      <rect x="7" y="7" width="213" height="326" rx="7" stroke={PRATA} strokeWidth=".5" strokeOpacity=".7" />
      <path d={JANELA} stroke={PRATA} strokeWidth="1.3" />
      <path d={JANELA} transform="translate(113.5 171) scale(.965) translate(-113.5 -171)" stroke={PRATA} strokeWidth=".5" strokeOpacity=".7" />
      <path d={RUNAS} stroke={PRATA} strokeWidth=".55" strokeLinecap="round" strokeOpacity=".85" />

      {/* GEMAS */}
      <g stroke="#2a0f5c" strokeWidth=".6" strokeLinejoin="round" fill="url(#vCristalA)">
        <polygon points="113.5,2 119.5,11 113.5,21 107.5,11" />
        <polygon points="113.5,319 119.5,329 113.5,338 107.5,329" />
        <polygon points="12,52 17,60 12,68 7,60" />
        <polygon points="215,52 220,60 215,68 210,60" />
        <polygon points="12,274 17,282 12,290 7,282" />
        <polygon points="215,274 220,282 215,290 210,282" />
      </g>

      {/* LUAS DOS CANTOS */}
      <g fill="url(#vLua)" stroke={PRATA} strokeWidth=".4">
        <path d={lua(17, 17, 9, 3, 8)} />
        <path d={lua(17, 17, 9, 3, 8)} transform="translate(227 0) scale(-1 1)" />
        <path d={lua(17, 17, 9, 3, 8)} transform="translate(0 340) scale(1 -1)" />
        <path d={lua(17, 17, 9, 3, 8)} transform="translate(227 340) scale(-1 -1)" />
      </g>

      {/* ANEL NA COR DA CARTA E BRILHO LEVE PULSANDO */}
      <rect x="1" y="1" width="225" height="338" rx="15" stroke={corBorda} strokeWidth="1.6" strokeOpacity=".9" />
      <path d={JANELA} fill={`url(#${idBrilho})`}>
        <animate attributeName="opacity" values=".5;1;.5" dur="4.6s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}
