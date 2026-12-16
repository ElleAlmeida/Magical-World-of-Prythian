import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FONTE_LEGIVEL = "'Nunito', 'Segoe UI', Arial, sans-serif";

// COMPONENTE PARA RENDERIZAR O VETOR SVG DETALHADO DE CADA CORTE
function RenderSvgCorte({ nomeCorte }) {
  const corteNormalizada = nomeCorte?.toLowerCase() || '';

  if (!nomeCorte || corteNormalizada.includes('não revelada') || corteNormalizada.includes('pendente')) {
    return (
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="32" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <polygon
          points="50,18 56,40 78,40 60,54 67,76 50,62 33,76 40,54 22,40 44,40"
          fill="url(#gradPendente)"
          stroke="#e9d5ff"
          strokeWidth="1.5"
          filter="drop-shadow(0 0 10px #c084fc)"
        />
        <defs>
          <linearGradient id="gradPendente" x1="50" y1="18" x2="50" y2="76" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#c084fc" />
            <stop offset="1" stopColor="#4c1d95" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
    if (corteNormalizada.includes('noturna')) {
    return (
      <svg width="130" height="130" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="clipNoturna"><circle cx="50" cy="50" r="42"/></clipPath>
          <linearGradient id="gradAroNoturna" x1="50" y1="6" x2="50" y2="94" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff"/><stop offset="0.5" stopColor="#c084fc"/><stop offset="1" stopColor="#6d28d9"/>
          </linearGradient>
        </defs>

        {/* Aro do emblema */}
        <circle cx="50" cy="50" r="46" stroke="url(#gradAroNoturna)" strokeWidth="2.5"/>

        {/* Montanhas facetadas */}
        <g clipPath="url(#clipNoturna)">
          <polygon points="50,36 36,62 47,66" fill="#e9d5ff"/>
          <polygon points="50,36 47,66 58,64" fill="#a855f7"/>
          <polygon points="50,36 58,64 66,60" fill="#4c1d95"/>
          <polygon points="36,62 27,57 18,72 33,76" fill="#7c3aed"/>
          <polygon points="36,62 47,66 33,76" fill="#c4b5fd"/>
          <polygon points="47,66 58,64 62,78 50,82" fill="#5b21b6"/>
          <polygon points="58,64 66,60 77,55 70,72 62,78" fill="#8b5cf6"/>
          <polygon points="77,55 96,72 84,80 70,72" fill="#c084fc"/>
          <polygon points="18,72 33,76 28,92 4,92 4,72" fill="#3b0764"/>
          <polygon points="33,76 47,66 50,82 40,96 28,92" fill="#6d28d9"/>
          <polygon points="50,82 62,78 70,72 84,80 78,96 60,96 40,96" fill="#2e1065"/>
          <polygon points="84,80 96,72 96,96 78,96" fill="#4c1d95"/>
          <g stroke="#1e0a3c" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
            <path d="M4 72L18 72L27 57L36 62L50 36L66 60L77 55L96 72"/>
            <path d="M50 36L47 66M50 36L58 64M36 62L47 66L58 64L66 60M18 72L33 76L47 66M33 76L50 82L62 78L70 72L77 55M62 78L58 64M47 66L50 82M70 72L84 80L96 72M33 76L28 92M50 82L40 96M62 78L60 96M84 80L78 96M27 57L18 72"/>
          </g>
        </g>

        {/* Três estrelas */}
        <polygon points="50.0,12.0 51.7,16.7 56.7,16.8 52.8,19.9 54.1,24.7 50.0,21.9 45.9,24.7 47.2,19.9 43.3,16.8 48.3,16.7" fill="#fde68a" stroke="#fffbeb" strokeWidth="0.4"/>
        <polygon points="34.0,26.0 35.2,29.3 38.8,29.5 36.0,31.6 36.9,35.0 34.0,33.1 31.1,35.0 32.0,31.6 29.2,29.5 32.8,29.3" fill="#fde68a" stroke="#fffbeb" strokeWidth="0.4"/>
        <polygon points="66.0,26.0 67.2,29.3 70.8,29.5 68.0,31.6 68.9,35.0 66.0,33.1 63.1,35.0 64.0,31.6 61.2,29.5 64.8,29.3" fill="#fde68a" stroke="#fffbeb" strokeWidth="0.4"/>
      </svg>
    );
  }
    if (corteNormalizada.includes('primaveril')) {
    return (
      <svg width="115" height="150" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <g id="arabescoPrimaveril" stroke="#f9a8d4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 108 C24 104 20 92 22 80 C24 68 20 58 24 46 C26 40 28 36 32 30" strokeWidth="1.3"/>
            <path d="M36 108 C30 113 24 113 22 109 C20 105 24 102 26 105" strokeWidth="1.1"/>
            <path d="M40 113 C34 119 28 119 26 115" strokeWidth="1"/>
            <path d="M36 30 C30 27 29 19 35 17 C39 16 40 21 37 22" strokeWidth="1.1"/>
            <path d="M22 80 C14 78 12 72 14 68 C20 70 23 74 22 80 Z" fill="#f9a8d4" strokeWidth="0.4"/>
            <path d="M23 62 C16 60 14 54 16 50 C22 52 25 56 23 62 Z" fill="#f9a8d4" strokeWidth="0.4"/>
            <path d="M25 46 C20 42 20 36 23 33 C27 36 28 41 25 46 Z" fill="#f9a8d4" strokeWidth="0.4"/>
            <path d="M21 92 C26 90 28 86 27 82 C23 84 21 88 21 92 Z" fill="#f9a8d4" strokeWidth="0.4"/>
            <path d="M24 70 C28 68 30 64 29 60 C25 62 23 66 24 70 Z" fill="#f9a8d4" strokeWidth="0.4"/>
            <circle cx="28" cy="40" r="1" fill="#f9a8d4" strokeWidth="0"/>
            <circle cx="19" cy="100" r="1" fill="#f9a8d4" strokeWidth="0"/>
          </g>
        </defs>

        {/* Arabescos laterais (espelhados) */}
        <use href="#arabescoPrimaveril"/>
        <use href="#arabescoPrimaveril" transform="translate(100 0) scale(-1 1)"/>

        {/* Moldura do medalhão */}
        <path d="M50 20 C54 22 58 24 62 28 L68 34 C70 36 70 38 70 40 L70 92 C70 95 69 97 67 99 L56 110 C53 112 51 113 50 114 C49 113 47 112 44 110 L33 99 C31 97 30 95 30 92 L30 40 C30 38 30 36 32 34 L38 28 C42 24 46 22 50 20 Z" fill="rgba(249, 168, 212, 0.08)" stroke="#f9a8d4" strokeWidth="2.2" strokeLinejoin="round"/>
        <path d="M50 20 C54 22 58 24 62 28 L68 34 C70 36 70 38 70 40 L70 92 C70 95 69 97 67 99 L56 110 C53 112 51 113 50 114 C49 113 47 112 44 110 L33 99 C31 97 30 95 30 92 L30 40 C30 38 30 36 32 34 L38 28 C42 24 46 22 50 20 Z" transform="translate(50 67) scale(0.86) translate(-50 -67)" stroke="#f9a8d4" strokeWidth="0.9" strokeLinejoin="round"/>

        {/* Ornamento do topo e da base */}
        <path d="M50 10 C47 13 47 17 50 19 C53 17 53 13 50 10 Z" fill="#f9a8d4" stroke="#f9a8d4" strokeWidth="0.6"/>
        <circle cx="43" cy="14" r="0.9" fill="#f9a8d4"/><circle cx="57" cy="14" r="0.9" fill="#f9a8d4"/>
        <circle cx="39" cy="12" r="0.7" fill="#f9a8d4"/><circle cx="61" cy="12" r="0.7" fill="#f9a8d4"/>
        <path d="M50 116 C47 119 47 122 50 125 C53 122 53 119 50 116 Z" fill="#f9a8d4" stroke="#f9a8d4" strokeWidth="0.6"/>

        {/* Rosa */}
        <g stroke="#5b1a3a" strokeWidth="0.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M50 70 C50 80 48 88 46 98" stroke="#f9a8d4" strokeWidth="2" fill="none"/>
          <path d="M49 88 C40 90 33 86 31 78 C39 77 47 81 49 88 Z" fill="#f472b6"/>
          <path d="M49 88 C43 85 37 82 33 79" fill="none" strokeWidth="0.6"/>
          <path d="M48 82 C57 82 64 76 66 68 C58 67 50 72 48 82 Z" fill="#f9a8d4"/>
          <path d="M48 82 C54 77 60 72 64 69" fill="none" strokeWidth="0.6"/>
          <path d="M47 96 C52 97 56 95 58 91 C54 90 49 92 47 96 Z" fill="#f472b6"/>
          <path d="M44 68 C40 71 38 72 35 72 C39 69 42 67 44 66 Z M56 68 C60 71 62 72 65 72 C61 69 58 67 56 66 Z" fill="#f472b6" strokeWidth="0.5"/>
          <path d="M36 50 C35 38 43 34 50 34 C57 34 65 38 64 50 C65 62 58 70 50 70 C42 70 35 62 36 50 Z" fill="#f472b6"/>
          <path d="M43 48 C42 38 58 38 57 48 C57 54 43 54 43 48 Z" fill="#fbcfe8"/>
          <path d="M47 46 C46 42 54 41 54 45 C54 49 49 50 48 47" fill="none" strokeWidth="0.7"/>
          <path d="M38 52 C42 58 58 58 62 52 C62 62 57 69 50 69 C43 69 38 62 38 52 Z" fill="#f9a8d4"/>
          <path d="M36 50 C37 60 43 67 50 69 C44 63 41 57 41 50 Z" fill="#f472b6" strokeWidth="0.6"/>
          <path d="M64 50 C63 60 57 67 50 69 C56 63 59 57 59 50 Z" fill="#fbcfe8" strokeWidth="0.6"/>
          <path d="M44 57 C48 61 54 61 58 57" fill="none" strokeWidth="0.6"/>
          <path d="M40 44 C41 50 46 54 50 54" fill="none" strokeWidth="0.6"/>
        </g>
      </svg>
    );
  }
    if (corteNormalizada.includes('estival')) {
    // ---------- Geometria da concha (calculada por código) ----------
    const f = (n) => n.toFixed(1);
    const rad = (g) => (g * Math.PI) / 180;
    const H = { x: 60, y: 100 };          // charneira (ponto de onde saem as nervuras)
    const RX = 51, RY = 55, N = 9;        // largura, altura e nº de gomos
    const A0 = -168, A1 = -12;            // ângulos de abertura do leque
    const ang = (k) => A0 + ((A1 - A0) * k) / N;
    const ptoConcha = (g, esc = 1) => [
      H.x + RX * esc * Math.cos(rad(g)),
      H.y + RY * esc * Math.sin(rad(g)),
    ];

    const gomos = Array.from({ length: N }, (_, k) => {
      const [x0, y0] = ptoConcha(ang(k));
      const [x1, y1] = ptoConcha(ang(k + 1));
      const gm = (ang(k) + ang(k + 1)) / 2;
      const [cx, cy] = ptoConcha(gm, 1.14); // ponto de controle: faz a borda "ondulada"
      const [mx, my] = ptoConcha(gm, 0.8);
      return {
        x0, y0, x1, y1, cx, cy, mx, my,
        d: `M${H.x} ${H.y} L${f(x0)} ${f(y0)} Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)} Z`,
      };
    });

    // Contorno externo (todos os gomos juntos)
    const contorno =
      `M${H.x} ${H.y} L${f(gomos[0].x0)} ${f(gomos[0].y0)} ` +
      gomos.map((g) => `Q${f(g.cx)} ${f(g.cy)} ${f(g.x1)} ${f(g.y1)}`).join(' ') +
      ' Z';

    // Arco pontilhado de textura
    const [ax0, ay0] = ptoConcha(-159, 0.66);
    const [ax1, ay1] = ptoConcha(-21, 0.66);
    const arcoTextura = `M${f(ax0)} ${f(ay0)} A${f(RX * 0.66)} ${f(RY * 0.66)} 0 0 1 ${f(ax1)} ${f(ay1)}`;

    // ---------- Geometria da estrela-do-mar ----------
    const SC = { x: 27, y: 103 };
    const pontas = [-75, -3, 69, 141, 213];
    const pol = (g, r) => [SC.x + r * Math.cos(rad(g)), SC.y + r * Math.sin(rad(g))];
    const estrelaMar =
      pontas
        .map((g, i) => {
          const [tx, ty] = pol(g, 21);
          const [vx, vy] = pol(g + 36, 4);
          const [nx, ny] = pol(pontas[(i + 1) % 5], 21);
          return `${i === 0 ? `M${f(tx)} ${f(ty)} ` : ''}Q${f(vx)} ${f(vy)} ${f(nx)} ${f(ny)}`;
        })
        .join(' ') + ' Z';

    // ---------- Brilhos ----------
    const brilho4 = (x, y, r) =>
      `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`;

    return (
      <svg width="120" height="130" viewBox="0 0 120 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="est-concha" x1="0" y1="40" x2="0" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#e0f2fe"/>
            <stop offset="0.55" stopColor="#7dd3fc"/>
            <stop offset="1" stopColor="#0284c7"/>
          </linearGradient>
          <linearGradient id="est-estrela" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fef3c7"/>
            <stop offset="1" stopColor="#f59e0b"/>
          </linearGradient>
        </defs>

        {/* Brilhos (canto superior direito) */}
        <motion.g
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="88,2 89.2,18 88,38 86.8,18" fill="#e0f2fe"/>
          <polygon points="68,18 88,16.8 108,18 88,19.2" fill="#e0f2fe"/>
          <path d={brilho4(88, 18, 8)} fill="#bae6fd" transform="rotate(45 88 18)"/>
          <circle cx="88" cy="18" r="2" fill="#ffffff"/>
          <circle cx="65" cy="18" r="0.8" fill="#bae6fd"/>
          <circle cx="111" cy="18" r="0.8" fill="#bae6fd"/>
          <circle cx="88" cy="41" r="0.9" fill="#bae6fd"/>
          <circle cx="88" cy="45.5" r="0.7" fill="#bae6fd"/>
        </motion.g>
        <path d={brilho4(100, 34, 5)} fill="none" stroke="#e0f2fe" strokeWidth="0.8" strokeLinejoin="round"/>

        {/* Orelha da concha (atrás) */}
        <path d="M63 99 L82 95 Q89 101 80 108 Q70 109 62 102 Z" fill="url(#est-concha)" stroke="#e0f2fe" strokeWidth="0.9" strokeLinejoin="round"/>
        <path d="M65 99.5 L82 97 M65 101 L82 101 M66 102.5 L79 106" stroke="#075985" strokeWidth="0.6" strokeLinecap="round"/>

        {/* Gomos da concha */}
        {gomos.map((g, k) => (
          <g key={k}>
            <path d={g.d} fill="url(#est-concha)" stroke="#075985" strokeWidth="0.8" strokeLinejoin="round"/>
            {k % 2 === 1 && <path d={g.d} fill="#ffffff" opacity="0.14"/>}
            <path d={`M${H.x} ${H.y} L${f(g.mx)} ${f(g.my)}`} stroke="#ffffff" strokeWidth="0.5" opacity="0.55" strokeLinecap="round"/>
          </g>
        ))}
        {/* Textura pontilhada + contorno brilhante */}
        <path d={arcoTextura} stroke="#075985" strokeWidth="1" strokeDasharray="0.1 2.3" strokeLinecap="round" opacity="0.6"/>
        <path d={contorno} stroke="#e0f2fe" strokeWidth="1.4" strokeLinejoin="round"/>
        <ellipse cx={H.x} cy={H.y} rx="3.4" ry="2.6" fill="#0369a1" stroke="#e0f2fe" strokeWidth="0.8"/>

        {/* Estrela-do-mar */}
        <path d={estrelaMar} fill="url(#est-estrela)" stroke="#fffbeb" strokeWidth="1.3" strokeLinejoin="round"/>
        <path
          d={estrelaMar}
          transform={`translate(${SC.x} ${SC.y}) scale(0.76) translate(${-SC.x} ${-SC.y})`}
          stroke="#92400e" strokeWidth="1" strokeDasharray="0.1 2" strokeLinecap="round"
        />
        {pontas.map((g, i) => {
          const [px, py] = pol(g, 16);
          return <path key={i} d={`M${SC.x} ${SC.y} L${f(px)} ${f(py)}`} stroke="#b45309" strokeWidth="0.7" strokeLinecap="round" opacity="0.75"/>;
        })}
        <circle cx={SC.x} cy={SC.y} r="1.4" fill="#fffbeb" stroke="#b45309" strokeWidth="0.5"/>
      </svg>
    );
  }
    if (corteNormalizada.includes('outonal')) {
    const f = (n) => n.toFixed(1);
    const PASSOS = 16; // suavidade de cada língua de fogo

    // Curva suave passando pelos pontos (estilo "desenho a mão")
    const suave = (pts) => {
      let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
      for (let k = 1; k < pts.length - 1; k++) {
        const [x, y] = pts[k];
        const [nx, ny] = pts[k + 1];
        d += ` Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
      }
      const ult = pts[pts.length - 1];
      return d + ` L${f(ult[0])} ${f(ult[1])}`;
    };

    // Cada língua de fogo é uma "fita" em S que afina até a ponta.
    //  x0,y0 = onde nasce | h = altura | w0 = meia-largura na base
    //  amp = força da ondulação | lean = inclinação | fase = Math.PI inverte o S
    const lingua = ({ x0, y0, h, w0, amp, lean, fase }) => {
      const ts = Array.from({ length: PASSOS + 1 }, (_, k) => k / PASSOS);
      const eixo = (t) => [
        x0 + lean * t + amp * Math.sin(fase + 1.6 * Math.PI * t) * Math.min(1, t * 4),
        y0 - h * t,
      ];
      const larg = (t) => w0 * Math.pow(1 - t, 0.85);
      const esq = ts.map((t) => { const [x, y] = eixo(t); return [x - larg(t), y]; });
      const dir = ts.map((t) => { const [x, y] = eixo(t); return [x + larg(t), y]; });
      return {
        contorno: suave(esq) + ' ' + suave([...dir].reverse()).replace('M', 'L') + ' Z',
        miolo: suave(ts.filter((t) => t > 0.1 && t < 0.82).map(eixo)), // risco claro no meio
      };
    };

    // De trás para frente (a central, mais alta, é desenhada por último)
    const linguas = [
      { x0: 17, y0: 105, h: 30, w0: 7, amp: 4, lean: -6, fase: 0 },
      { x0: 83, y0: 105, h: 34, w0: 7, amp: 4, lean: 6, fase: Math.PI },
      { x0: 22, y0: 107, h: 46, w0: 10, amp: 5, lean: -3, fase: Math.PI },
      { x0: 79, y0: 107, h: 52, w0: 10, amp: 5, lean: 3, fase: 0 },
      { x0: 31, y0: 107, h: 60, w0: 11, amp: 6, lean: -3, fase: 0 },
      { x0: 69, y0: 107, h: 64, w0: 11, amp: 6, lean: 3, fase: Math.PI },
      { x0: 41, y0: 109, h: 72, w0: 12, amp: 6, lean: -2, fase: Math.PI },
      { x0: 59, y0: 109, h: 76, w0: 12, amp: 6, lean: 2, fase: 0 },
      { x0: 50, y0: 109, h: 92, w0: 13, amp: 7, lean: 2, fase: 0 },
    ].map(lingua);

    // ---------- Brilhos, riscos e fagulhas ----------
    // estrela de 4 pontas alongada na vertical (rv = ponta vertical, rh = horizontal)
    const brilho = (x, y, rv, rh) =>
      `M${x} ${y - rv} Q${x} ${y} ${x + rh} ${y} Q${x} ${y} ${x} ${y + rv} Q${x} ${y} ${x - rh} ${y} Q${x} ${y} ${x} ${y - rv}Z`;
    const estrelas = [
      [16.3, 40.6, 6], [68, 26, 5], [35, 18, 3.5], [86.6, 84, 5],
      [14, 95, 4.5], [25, 27, 2.2], [77, 37, 2.2], [69.4, 108, 2],
    ];
    const fagulhas = [
      [44, 38], [52, 30], [55, 52], [47, 64], [60, 70], [44, 82], [53, 90], [57, 40], [48, 50],
    ];

    return (
      <svg width="110" height="143" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* ponta clara → base vermelha (vale para todas as línguas) */}
          <linearGradient id="out-fogo" x1="0" y1="14" x2="0" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fef3c7"/>
            <stop offset="0.3" stopColor="#fdba74"/>
            <stop offset="0.65" stopColor="#f97316"/>
            <stop offset="1" stopColor="#b91c1c"/>
          </linearGradient>
          <linearGradient id="out-brasa" x1="0" y1="92" x2="0" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#c2410c"/>
            <stop offset="1" stopColor="#7c2d12"/>
          </linearGradient>
          <radialGradient id="out-halo">
            <stop offset="0" stopColor="#f97316" stopOpacity="0.5"/>
            <stop offset="1" stopColor="#ea580c" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Halo que pulsa */}
        <motion.circle
          cx="50" cy="70" r="46" fill="url(#out-halo)"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Riscos finos (como no desenho) */}
        <g stroke="#fdba74" strokeWidth="0.6" strokeLinecap="round" opacity="0.8">
          <path d="M56 8 L56 17"/>
          <path d="M57 26 L57 35"/>
          <path d="M92 100 L92 109"/>
          <path d="M9 66 L9 74"/>
          <path d="M95 54 L95 61"/>
        </g>

        {/* Línguas de fogo */}
        {linguas.map((l, i) => (
          <g key={i}>
            <path d={l.contorno} fill="url(#out-fogo)" stroke="#7c2d12" strokeWidth="0.7" strokeLinejoin="round"/>
            <path d={l.miolo} stroke="#fff7ed" strokeWidth="0.5" strokeLinecap="round" opacity="0.65"/>
          </g>
        ))}

        {/* Monte de brasas na base */}
        <ellipse cx="50" cy="109" rx="40" ry="9" fill="url(#out-brasa)"/>
        <ellipse cx="50" cy="108" rx="28" ry="4.8" fill="#ea580c" opacity="0.55"/>
        <g fill="#fdba74">
          <circle cx="30" cy="110" r="0.8"/><circle cx="40" cy="113" r="0.6"/>
          <circle cx="58" cy="114" r="0.8"/><circle cx="68" cy="110" r="0.6"/>
          <circle cx="50" cy="111" r="0.7"/>
        </g>

        {/* Fagulhas dentro do fogo */}
        {fagulhas.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 0.7 : 0.5} fill="#fff7ed" opacity="0.85"/>
        ))}

        {/* Estrelas */}
        {estrelas.map(([x, y, r], i) => (
          <path key={i} d={brilho(x, y, r * 1.35, r)} fill="#fff7ed" stroke="#fdba74" strokeWidth="0.4" strokeLinejoin="round"/>
        ))}
      </svg>
    );
  }
    if (corteNormalizada.includes('invernal')) {
    const f = (n) => n.toFixed(1);
    const C = { x: 50, y: 67 }; // centro do floco
    const R = 25;               // raio das pontas
    const RV = 17;              // raio dos "vales" entre as pontas
    const rad = (g) => (g * Math.PI) / 180;
    // ponto em coordenadas polares: 0° = para cima, girando no sentido horário
    const pol = (r, g) => [C.x + r * Math.sin(rad(g)), C.y - r * Math.cos(rad(g))];
    const pts = (arr) => arr.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
    const bracos = [0, 60, 120, 180, 240, 300];

    // Silhueta do floco (6 pontas) e moldura interna
    const estrela = (r1, r2) =>
      bracos.flatMap((g) => [pol(r1, g), pol(r2, g + 30)]);
    const silhueta = pts(estrela(R, RV));
    const moldura = pts(estrela(20.5, 13.5));
    const hex9 = pts(bracos.map((g) => pol(9, g)));
    const hex5 = pts(bracos.map((g) => pol(5.5, g)));

    // Cachos de vento (o de baixo é o mesmo girado 180°)
    const vento = (
      <g stroke="#bae6fd" strokeWidth="0.55" strokeLinecap="round" fill="none">
        {[0, 1, 2].map((k) => (
          <path
            key={k}
            transform={`translate(${k * 1.5} ${k * 0.7})`}
            d="M36 52 C36 38 52 36 58 28 C62 22 61 14 55 12.5 C50.5 11.5 48.5 16 52 17.5"
          />
        ))}
        <path d="M50 47 C55 46 60 44 59.5 40 C59 37 55.5 38.5 57 41"/>
      </g>
    );

    return (
      <svg width="106" height="142" viewBox="0 0 100 134" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="inv-floco">
            <stop offset="0" stopColor="#dbeafe"/>
            <stop offset="0.55" stopColor="#60a5fa"/>
            <stop offset="1" stopColor="#1e40af"/>
          </radialGradient>
          <linearGradient id="inv-gelo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0f9ff"/>
            <stop offset="1" stopColor="#7dd3fc"/>
          </linearGradient>
          <radialGradient id="inv-halo">
            <stop offset="0" stopColor="#93c5fd" stopOpacity="0.5"/>
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Halo que pulsa */}
        <motion.circle
          cx={C.x} cy={C.y} r="38" fill="url(#inv-halo)"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Cachos de vento */}
        {vento}
        <g transform={`rotate(180 ${C.x} ${C.y})`}>{vento}</g>

        {/* Linha e pontinhos de cima e de baixo */}
        <path d="M50 31 L50 42" stroke="#bae6fd" strokeWidth="0.5"/>
        <g fill="#e0f2fe">
          <circle cx="50" cy="27" r="0.5"/><circle cx="50" cy="29.3" r="0.5"/>
          <circle cx="50" cy="95" r="0.5"/><circle cx="50" cy="97.6" r="0.5"/>
          <circle cx="50" cy="100.2" r="0.5"/>
        </g>

        {/* Raios nas pontas diagonais */}
        {[60, 120, 240, 300].map((g) => {
          const [x1, y1] = pol(27, g);
          const [x2, y2] = pol(32.5, g);
          const [x3, y3] = pol(34.5, g);
          return (
            <g key={g}>
              <path d={`M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`} stroke="#bae6fd" strokeWidth="0.5"/>
              <circle cx={f(x3)} cy={f(y3)} r="0.6" fill="#e0f2fe"/>
            </g>
          );
        })}

        {/* Floco de neve */}
        <polygon points={silhueta} fill="url(#inv-floco)" stroke="#f0f9ff" strokeWidth="0.8" strokeLinejoin="round"/>
        <polygon points={moldura} stroke="#f0f9ff" strokeWidth="0.5" strokeLinejoin="round" opacity="0.8"/>
        <polygon points={hex9} stroke="#f0f9ff" strokeWidth="0.5" opacity="0.9"/>
        <polygon points={hex5} stroke="#f0f9ff" strokeWidth="0.5" opacity="0.9"/>

        {/* Placas nos vales (entre as pontas) */}
        {bracos.map((g) => (
          <g key={g} transform={`translate(${C.x} ${C.y}) rotate(${g + 30})`}>
            <polygon points="0,-8.5 3,-12.5 0,-16 -3,-12.5" fill="#bae6fd" fillOpacity="0.25" stroke="#f0f9ff" strokeWidth="0.45" strokeLinejoin="round"/>
            <path d="M0 -8.5 L0 -16 M-1.5 -10.5 L-1.5 -14.5 M1.5 -10.5 L1.5 -14.5" stroke="#f0f9ff" strokeWidth="0.3" opacity="0.8"/>
          </g>
        ))}

        {/* Braços: eixo, losango interno e ponta de gelo */}
        {bracos.map((g, i) => (
          <g key={g} transform={`translate(${C.x} ${C.y}) rotate(${g})`} strokeLinejoin="round">
            <path d={`M0 0 L0 -${R}`} stroke="#f0f9ff" strokeWidth="0.55"/>
            {/* losango interno (alterna azul) */}
            <polygon points="0,-6 3.2,-10 0,-14 -3.2,-10" fill={i % 2 ? '#bae6fd' : '#3b82f6'} fillOpacity="0.55" stroke="#f0f9ff" strokeWidth="0.45"/>
            {/* ponta de gelo facetada */}
            <polygon points="0,-25 6,-18 0,-15 -6,-18" fill="url(#inv-gelo)" stroke="#f0f9ff" strokeWidth="0.55"/>
            <polygon points="0,-24 5.2,-18.2 0,-16.5" fill="#3b82f6" fillOpacity="0.7"/>
            <polygon points="0,-24 -5.2,-18.2 0,-16.5" fill="#e0f2fe" fillOpacity="0.9"/>
          </g>
        ))}
        <circle cx={C.x} cy={C.y} r="1.6" fill="#f0f9ff"/>

        {/* Cristal pendurado */}
        <polygon points="50,105 47,108.5 47,119 50,123.5 53.4,119 53.4,108.5" fill="url(#inv-gelo)" stroke="#f0f9ff" strokeWidth="0.6" strokeLinejoin="round"/>
        <polygon points="50,105 47,108.5 50,111 53.4,108.5" fill="#e0f2fe" fillOpacity="0.9"/>
        <polygon points="47,108.5 50,111 50,123.5 47,119" fill="#3b82f6" fillOpacity="0.45"/>
        <path d="M47 119 L50 115.5 L53.4 119 M50 111 L50 123.5" stroke="#f0f9ff" strokeWidth="0.4" fill="none" strokeLinejoin="round"/>
      </svg>
    );
  }

  
    if (corteNormalizada.includes('diurna')) {
    const f = (n) => n.toFixed(1);
    const C = { x: 50, y: 82 }; // centro do sol
    const R0 = 17;              // raio do disco (as chamas nascem aqui)
    const N = 12;               // nº de chamas
    const PASSOS = 14;          // suavidade de cada chama

    // Curva suave passando pelos pontos (estilo "desenho a mão")
    const suave = (pts) => {
      let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
      for (let k = 1; k < pts.length - 1; k++) {
        const [x, y] = pts[k];
        const [nx, ny] = pts[k + 1];
        d += ` Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
      }
      const ult = pts[pts.length - 1];
      return d + ` L${f(ult[0])} ${f(ult[1])}`;
    };

    // Cada chama é uma "fita" ondulada que afina até a ponta.
    // As de cima e de baixo são bem mais longas que as dos lados.
    const chamas = Array.from({ length: N }, (_, i) => {
      const rot = i * (360 / N); // 0 = para cima
      const v = Math.cos((rot * Math.PI) / 180); // 1 = cima, -1 = baixo
      const L = 38 + (v > 0 ? 40 * Math.pow(v, 8) : 25 * Math.pow(-v, 8));
      const u = L - R0;
      const amp = 1.5 + 0.12 * u; // ondulação maior nas chamas longas
      const w0 = 5.2;             // meia-largura na base

      const eixo = (t) => [amp * Math.sin(1.5 * Math.PI * t), -(R0 - 1 + (u + 1) * t)];
      const larg = (t) => w0 * Math.pow(1 - t, 0.8);
      const ts = Array.from({ length: PASSOS + 1 }, (_, k) => k / PASSOS);

      const esq = ts.map((t) => { const [x, y] = eixo(t); return [x - larg(t), y]; });
      const dir = ts.map((t) => { const [x, y] = eixo(t); return [x + larg(t), y]; });
      const contorno = suave(esq) + ' ' + suave([...dir].reverse()).replace('M', 'L') + ' Z';

      // riscos internos (traço de nanquim)
      const riscos = [-0.45, 0, 0.45].map((o) =>
        suave(
          ts.filter((t) => t > 0.08 && t < 0.88).map((t) => {
            const [x, y] = eixo(t);
            return [x + o * larg(t), y];
          })
        )
      );
      return { rot, contorno, riscos };
    });

    // ---------- Brilhos e pontinhos ----------
    const brilho4 = (x, y, r) =>
      `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`;
    const estrelinhas = [
      [44.3, 20.5, 2.8], [73.6, 55.5, 2.8], [23.6, 61.3, 2.8],
      [12, 85, 2.8], [29, 109.7, 2.8], [78, 104.8, 2.8],
    ];
    const pontinhos = [
      [38, 14], [60, 24], [66, 36], [30, 45], [20, 52], [82, 66], [92, 82], [8, 96],
      [90, 98], [20, 118], [36, 126], [68, 122], [64, 136], [56, 142], [74, 112], [85, 78],
    ];

    return (
      <svg width="104" height="156" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* o degradê gira junto com cada chama: ponta clara → base alaranjada */}
          <linearGradient id="diu-chama" x1="0" y1="-45" x2="0" y2="-17" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fef9c3"/>
            <stop offset="0.5" stopColor="#fde047"/>
            <stop offset="1" stopColor="#f59e0b"/>
          </linearGradient>
          <radialGradient id="diu-disco">
            <stop offset="0" stopColor="#ffffff"/>
            <stop offset="0.55" stopColor="#fef08a"/>
            <stop offset="1" stopColor="#facc15"/>
          </radialGradient>
          <radialGradient id="diu-halo">
            <stop offset="0" stopColor="#fde047" stopOpacity="0.55"/>
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Halo que pulsa */}
        <motion.circle
          cx={C.x} cy={C.y} r="34" fill="url(#diu-halo)"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Pontinhos */}
        {pontinhos.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 0.8 : 0.55} fill="#fef9c3" opacity="0.85"/>
        ))}

        {/* Chamas */}
        {chamas.map((c, i) => (
          <g key={i} transform={`translate(${C.x} ${C.y}) rotate(${c.rot})`}>
            <path d={c.contorno} fill="url(#diu-chama)" stroke="#fffbeb" strokeWidth="0.6" strokeLinejoin="round"/>
            {c.riscos.map((d, k) => (
              <path key={k} d={d} stroke="#b45309" strokeWidth="0.45" strokeLinecap="round" opacity="0.55"/>
            ))}
          </g>
        ))}

        {/* Disco do sol (anel duplo) */}
        <circle cx={C.x} cy={C.y} r={R0} fill="url(#diu-disco)" stroke="#fffbeb" strokeWidth="1.3"/>
        <circle cx={C.x} cy={C.y} r={R0 - 2.6} stroke="#f59e0b" strokeWidth="0.8" opacity="0.85"/>

        {/* Estrelinhas */}
        {estrelinhas.map(([x, y, r], i) => (
          <path key={i} d={brilho4(x, y, r)} fill="#fffbeb" stroke="#fde047" strokeWidth="0.4" strokeLinejoin="round"/>
        ))}
      </svg>
    );
  }

 
    if (corteNormalizada.includes('crepuscular')) {
    const f = (n) => n.toFixed(1);

    // ---------- Sol: 10 chamas curvas girando em volta do disco ----------
    const SOL = { x: 50, y: 32 };
    const R0 = 16; // onde a chama começa (depois do disco + anel)
    const chamas = Array.from({ length: 10 }, (_, i) => {
      const L = i % 2 === 0 ? 27 : 22; // chamas longas e curtas se alternando
      const u = L - R0;
      return {
        rot: i * 36,
        d:
          `M-3 -${R0} C-5 -${f(R0 + 0.35 * u)} 3 -${f(R0 + 0.72 * u)} 2 -${L} ` +
          `C7 -${f(R0 + 0.7 * u)} 0 -${f(R0 + 0.3 * u)} 3.4 -${R0} Z`,
        brilho: `M0.4 -${R0 + 1} C-1.2 -${f(R0 + 0.4 * u)} 2.6 -${f(R0 + 0.7 * u)} 1.8 -${L - 3}`,
      };
    });

    // ---------- Lua crescente ----------
    // círculo externo (centro 50,70 r24) menos círculo interno (centro 50,61 r21)
    const luaPath = 'M29.2 58 A24 24 0 1 0 70.8 58 A21 21 0 1 1 29.2 58 Z';
    // arcos de textura na parte de baixo da lua (centro 50,70)
    const arcoLua = (r) => {
      const a = (g) => [50 + r * Math.cos((g * Math.PI) / 180), 70 + r * Math.sin((g * Math.PI) / 180)];
      const [x0, y0] = a(155);
      const [x1, y1] = a(25);
      return `M${f(x0)} ${f(y0)} A${r} ${r} 0 0 0 ${f(x1)} ${f(y1)}`;
    };

    // ---------- Enfeites ----------
    const brilho4 = (x, y, r) =>
      `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`;
    // folha pontuda (formato de lente) centrada em (x,y), girada em "rot" graus
    const folha = (x, y, rx, ry, rot, k) => (
      <path
        key={k}
        d={`M${-rx} 0 Q0 ${-ry} ${rx} 0 Q0 ${ry} ${-rx} 0Z`}
        transform={`translate(${x} ${y}) rotate(${rot})`}
        fill="url(#cre-enfeite)"
      />
    );
    // 4 pontinhos agrupados (sinal = 1 à esquerda, -1 à direita, espelhado)
    const pontos = (x, y, sinal, k) => (
      <g key={k} fill="#fbcfe8">
        <circle cx={x} cy={y} r="1.2"/>
        <circle cx={x + 3 * sinal} cy={y - 2} r="1"/>
        <circle cx={x + 5.6 * sinal} cy={y + 0.2} r="1.2"/>
        <circle cx={x + 2.6 * sinal} cy={y + 2.8} r="1"/>
      </g>
    );

    return (
      <svg width="104" height="156" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cre-chama" x1="0" y1="-27" x2="0" y2="-16" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fde68a"/>
            <stop offset="1" stopColor="#f43f5e"/>
          </linearGradient>
          <radialGradient id="cre-disco">
            <stop offset="0" stopColor="#fffbeb"/>
            <stop offset="0.55" stopColor="#fbbf24"/>
            <stop offset="1" stopColor="#f43f5e"/>
          </radialGradient>
          <radialGradient id="cre-halo">
            <stop offset="0" stopColor="#fb923c" stopOpacity="0.55"/>
            <stop offset="1" stopColor="#f43f5e" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="cre-lua" x1="0" y1="56" x2="0" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f5d0fe"/>
            <stop offset="0.5" stopColor="#c026d3"/>
            <stop offset="1" stopColor="#581c87"/>
          </linearGradient>
          <linearGradient id="cre-enfeite" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0abfc"/>
            <stop offset="1" stopColor="#f472b6"/>
          </linearGradient>
        </defs>

        {/* Estrelas dos cantos (vazadas) e estrelinhas sólidas */}
        {[[13, 22], [87, 22], [13, 128], [87, 128]].map(([x, y], i) => (
          <path key={i} d={brilho4(x, y, 6.5)} stroke="#fdf4ff" strokeWidth="1.1" strokeLinejoin="round"/>
        ))}
        <path d={brilho4(24, 134, 2.6)} fill="#fdf4ff"/>
        <path d={brilho4(76, 134, 2.6)} fill="#fdf4ff"/>

        {/* Halo + sol (pulsa suavemente) */}
        <motion.circle
          cx={SOL.x} cy={SOL.y} r="26" fill="url(#cre-halo)"
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {chamas.map((c, i) => (
          <g key={i} transform={`translate(${SOL.x} ${SOL.y}) rotate(${c.rot})`}>
            <path d={c.d} fill="url(#cre-chama)" stroke="#fff7ed" strokeWidth="0.5" strokeLinejoin="round"/>
            <path d={c.brilho} stroke="#fff7ed" strokeWidth="0.5" strokeLinecap="round" opacity="0.75"/>
          </g>
        ))}
        <circle cx={SOL.x} cy={SOL.y} r="13.6" stroke="#fda4af" strokeWidth="0.6" opacity="0.8"/>
        <circle cx={SOL.x} cy={SOL.y} r="10" fill="url(#cre-disco)" stroke="#fff7ed" strokeWidth="0.8"/>

        {/* Lua crescente */}
        <path d={luaPath} fill="url(#cre-lua)" stroke="#fdf4ff" strokeWidth="0.9" strokeLinejoin="round"/>
        <path d={arcoLua(21)} stroke="#fdf4ff" strokeWidth="0.6" strokeDasharray="3 2.2" strokeLinecap="round" opacity="0.55"/>
        <path d={arcoLua(18.2)} stroke="#fdf4ff" strokeWidth="0.5" strokeDasharray="2 2.6" strokeLinecap="round" opacity="0.4"/>

        {/* Folhas e raios ao redor da lua */}
        {folha(12, 70, 6, 1.5, 0, 'l1')}
        {folha(88, 70, 6, 1.5, 0, 'l2')}
        {folha(21, 87, 5.5, 1.7, -28, 'l3')}
        {folha(79, 87, 5.5, 1.7, 28, 'l4')}
        {folha(33, 101, 5.5, 1.7, -62, 'l5')}
        {folha(67, 101, 5.5, 1.7, 62, 'l6')}
        {folha(50, 108, 6, 2.1, 90, 'l7')}
        <path d="M17 98 L24 91 M83 98 L76 91" stroke="#f0abfc" strokeWidth="0.9" strokeLinecap="round"/>

        {/* Raios verticais abaixo */}
        <g stroke="#f0abfc" strokeLinecap="round">
          <path d="M50 117 L50 134" strokeWidth="1.1"/>
          <path d="M45 114 L44 130" strokeWidth="1"/>
          <path d="M55 114 L56 130" strokeWidth="1"/>
          <path d="M40.5 111 L38.5 123" strokeWidth="0.9"/>
          <path d="M59.5 111 L61.5 123" strokeWidth="0.9"/>
        </g>

        {/* Pontinhos */}
        {pontos(15, 46, 1, 'p1')}
        {pontos(85, 46, -1, 'p2')}
        {pontos(16, 59, 1, 'p3')}
        {pontos(84, 59, -1, 'p4')}
        {pontos(17, 80, 1, 'p5')}
        {pontos(83, 80, -1, 'p6')}
        {pontos(41, 99, 1, 'p7')}
        {pontos(59, 99, -1, 'p8')}
      </svg>
    );
  }
    if (corteNormalizada.includes('pesadelos')) {
    // Estrela de 4 pontas côncava (constelações ao redor da espada)
    const estrela = (x, y, r, k) => (
      <path
        key={k}
        d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`}
        fill="#f5f3ff"
        stroke="#c4b5fd"
        strokeWidth="0.4"
      />
    );

    // Espada (cabo + anéis + lâmina). Fica numa constante porque é desenhada de novo
    // por cima da serpente, nos pontos em que ela passa "por trás" da espada.
    const espada = (
      <g>
        {/* Cabo */}
        <rect x="47.8" y="62" width="4.4" height="27" fill="url(#pes-cabo)" stroke="#e9d5ff" strokeWidth="0.5"/>
        <ellipse cx="50" cy="71" rx="3.6" ry="1.2" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="0.4"/>
        <ellipse cx="50" cy="80" rx="3.6" ry="1.2" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="0.4"/>
        {/* Pomo */}
        <polygon points="50,55 54.5,61 50,67 45.5,61" fill="#c4b5fd" stroke="#f5f3ff" strokeWidth="0.5"/>
        <circle cx="50" cy="61" r="1.3" fill="#2e1065"/>
        {/* Lâmina (metade clara + metade escura) */}
        <polygon points="46.8,100 50,100 50,158" fill="#e9d5ff" stroke="#f5f3ff" strokeWidth="0.4" strokeLinejoin="round"/>
        <polygon points="50,100 53.2,100 50,158" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="0.4" strokeLinejoin="round"/>
      </g>
    );

    // Trechos do corpo da serpente (a largura "w" afina até a cauda)
    const corpo = [
      { d: 'M53 37 C72 44 66 56 50 57', w: 7 },
      { d: 'M50 57 C35 59 35 72 50 74', w: 7 },
      { d: 'M50 74 C65 76 65 90 50 92', w: 6.6 },
      { d: 'M50 92 C35 94 35 108 50 110', w: 6 },
      { d: 'M50 110 C63 112 63 124 50 126', w: 5 },
      { d: 'M50 126 C40 128 40 138 49 141', w: 4 },
      { d: 'M49 141 C55 143 54 151 46 150', w: 2.6 },
    ];

    return (
      <svg width="92" height="156" viewBox="0 0 100 170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pes-cabo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c4b5fd"/>
            <stop offset="1" stopColor="#5b21b6"/>
          </linearGradient>
          <linearGradient id="pes-lua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4c1d95"/>
            <stop offset="1" stopColor="#1c0a2e"/>
          </linearGradient>
          <radialGradient id="pes-gema">
            <stop offset="0" stopColor="#e879f9" stopOpacity="0.9"/>
            <stop offset="1" stopColor="#a855f7" stopOpacity="0"/>
          </radialGradient>
          {/* Recortes: faixas onde a serpente passa por trás da espada */}
          <clipPath id="pes-c1"><rect x="40" y="69" width="20" height="10"/></clipPath>
          <clipPath id="pes-c2"><rect x="40" y="106" width="20" height="8"/></clipPath>
          <clipPath id="pes-c3"><rect x="40" y="137" width="20" height="8"/></clipPath>
        </defs>

        {/* Estrela do topo + pontinhos */}
        {estrela(50, 8, 6, 'topo')}
        <circle cx="50" cy="17" r="1.3" fill="#e9d5ff"/>
        <circle cx="50" cy="22" r="0.9" fill="#c4b5fd"/>

        {/* Constelações laterais */}
        {estrela(26, 72, 4.2, 'e1')}
        {estrela(74, 72, 4.2, 'd1')}
        {estrela(26, 114, 3.6, 'e2')}
        {estrela(74, 114, 3.6, 'd2')}
        {[78, 83, 97, 102, 107].map((y) => (
          <g key={y}>
            <circle cx="26" cy={y} r="0.8" fill="#c4b5fd"/>
            <circle cx="74" cy={y} r="0.8" fill="#c4b5fd"/>
          </g>
        ))}

        {/* Lua crescente */}
        <path
          d="M24.5 25 A30 30 0 1 0 75.5 25 A27 27 0 1 1 24.5 25 Z"
          fill="url(#pes-lua)" stroke="#e9d5ff" strokeWidth="1.2" strokeLinejoin="round"
        />
        <circle cx="50" cy="66" r="1.8" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.8"/>
        <circle cx="40" cy="64" r="1.4" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.8"/>
        <circle cx="60" cy="65" r="1.5" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.8"/>
        <circle cx="31" cy="55" r="1.2" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.8"/>
        <circle cx="69" cy="55" r="1.2" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.8"/>

        {/* Espada */}
        {espada}

        {/* Serpente: contorno claro + miolo escuro + escamas */}
        {corpo.map((s, i) => (
          <g key={i} strokeLinecap="round" fill="none">
            <path d={s.d} stroke="#d8b4fe" strokeWidth={s.w + 1.4}/>
            <path d={s.d} stroke="#1c0a2e" strokeWidth={s.w}/>
            <path d={s.d} stroke="#a855f7" strokeWidth={Math.max(s.w - 2, 0.8)} strokeLinecap="butt" strokeDasharray="0.7 2.1" opacity="0.6"/>
          </g>
        ))}

        {/* Espada por cima da serpente onde ela passa por trás */}
        <g clipPath="url(#pes-c1)">{espada}</g>
        <g clipPath="url(#pes-c2)">{espada}</g>
        <g clipPath="url(#pes-c3)">{espada}</g>

        {/* Guarda */}
        <rect x="24" y="87.8" width="52" height="4.4" rx="0.8" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="0.6"/>
        <polygon points="16,90 24,86.6 24,93.4" fill="#c4b5fd" stroke="#f5f3ff" strokeWidth="0.5" strokeLinejoin="round"/>
        <polygon points="84,90 76,86.6 76,93.4" fill="#c4b5fd" stroke="#f5f3ff" strokeWidth="0.5" strokeLinejoin="round"/>
        <path d="M50 81 L58.5 91 L50 102 L41.5 91 Z" fill="#3b0764" stroke="#e9d5ff" strokeWidth="0.8" strokeLinejoin="round"/>

        {/* Gema da guarda (pulsa) */}
        <motion.circle
          cx="50" cy="91" r="8" fill="url(#pes-gema)"
          animate={{ opacity: [0.25, 0.85, 0.25] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ellipse cx="50" cy="91" rx="3.2" ry="4.4" fill="#0a0316" stroke="#e9d5ff" strokeWidth="0.7"/>
        <circle cx="49" cy="89.2" r="0.9" fill="#ffffff"/>

        {/* Cabeça da serpente */}
        <g transform="translate(57 31) rotate(-45) scale(1.55)" strokeLinejoin="round">
          <path d="M-6 3 C0 5.5 6 4.5 10.5 3 L5 1.4 L-4 1 Z" fill="#1c0a2e" stroke="#d8b4fe" strokeWidth="0.7"/>
          <path d="M8 2 L15 3 L19 1.2 M15 3 L19 5" stroke="#f0abfc" strokeWidth="0.7" strokeLinecap="round"/>
          <path d="M-8 -1 C-7 -5.5 2 -6.5 8 -4.2 C11 -3 12.5 -1.5 12.5 -1 L6 0.4 L-4 1 Z" fill="#1c0a2e" stroke="#d8b4fe" strokeWidth="0.7"/>
          <path d="M-5 -3 C-1 -4.6 4 -4.4 7 -3.2" stroke="#a855f7" strokeWidth="0.6" strokeDasharray="0.6 1.2"/>
          <polygon points="8.5,-1.2 9.6,-1.2 9.1,2" fill="#ffffff"/>
          <polygon points="5.5,0.2 6.6,0.2 6.1,3" fill="#ffffff"/>
          <circle cx="1" cy="-2.6" r="1.1" fill="#f0abfc"/>
          <circle cx="1" cy="-2.6" r="0.4" fill="#0a0316"/>
        </g>
      </svg>
    );
  }
   
}
const CORES_BRILHO = {
  noturna: '#c084fc',
  primaveril: '#f472b6',
  estival: '#38bdf8',
  outonal: '#f97316',
  invernal: '#93c5fd',
  diurna: '#fde047',
  crepuscular: '#e879f9',
  pesadelos: '#a855f7',
};

const POSICOES_BRILHO = [
  { top: '4%',  left: '14%', size: 22, delay: 0 },
  { top: '10%', left: '82%', size: 16, delay: 0.7 },
  { top: '42%', left: '2%',  size: 14, delay: 1.4 },
  { top: '55%', left: '94%', size: 20, delay: 0.3 },
  { top: '86%', left: '16%', size: 16, delay: 1.1 },
  { top: '90%', left: '78%', size: 22, delay: 1.8 },
];

export function VetorSimboloCorte({ nomeCorte }) {
  const nome = nomeCorte?.toLowerCase() || '';
  const pendente = !nomeCorte || nome.includes('não revelada') || nome.includes('pendente');
  const chave = Object.keys(CORES_BRILHO).find((k) => nome.includes(k));
  const cor = CORES_BRILHO[chave] || '#c084fc';

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        padding: '28px',
        margin: '-28px',
      }}
    >
      {/* Halo pulsante atrás do símbolo */}
      {!pendente && (
        <motion.div
          animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.9, 1.12, 0.9] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: '10%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${cor}88 0%, ${cor}33 45%, transparent 72%)`,
            filter: 'blur(6px)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Símbolo com brilho na borda */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'inline-flex',
          filter: `drop-shadow(0 0 3px ${cor}) drop-shadow(0 0 12px ${cor})`,
        }}
      >
        {/* CORREÇÃO: Chama a função de desenho SVG em vez de chamar a si mesmo */}
        <RenderSvgCorte nomeCorte={nomeCorte} />
      </div>

      {/* Estrelinhas piscando */}
      {!pendente && POSICOES_BRILHO.map((b, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 20"
          animate={{ opacity: [0, 1, 0], scale: [0.3, 1.15, 0.3], rotate: [0, 45, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: b.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            zIndex: 2,
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            pointerEvents: 'none',
            filter: `drop-shadow(0 0 5px ${cor}) drop-shadow(0 0 2px #ffffff)`,
          }}
        >
          <path d="M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0 Z" fill="#ffffff" />
        </motion.svg>
      ))}
    </div>
  );
}
const CORES_FUNDO = ['#ffffff', '#e9d5ff', '#c084fc', '#f0abfc', '#fde68a', '#bae6fd'];
const CAMINHO_BRILHO = 'M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0 Z';

function gerarFundoBrilhos() {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const cor = () => CORES_FUNDO[Math.floor(Math.random() * CORES_FUNDO.length)];
  return {
    pontos: Array.from({ length: 90 }, (_, i) => ({
      id: i, top: `${rnd(0, 100)}%`, left: `${rnd(0, 100)}%`,
      size: rnd(1, 4), duration: rnd(1.5, 4.5), delay: rnd(0, 3),
    })),
    brilhos: Array.from({ length: 34 }, (_, i) => ({
      id: i, top: `${rnd(0, 98)}%`, left: `${rnd(0, 98)}%`,
      size: rnd(12, 34), duration: rnd(2.4, 5), delay: rnd(0, 5), cor: cor(),
    })),
    particulas: Array.from({ length: 26 }, (_, i) => ({
      id: i, left: `${rnd(0, 100)}%`, size: rnd(2, 5), cor: cor(),
      duration: rnd(9, 20), delay: rnd(0, 12), deriva: rnd(-40, 40),
    })),
  };
}

export function PerfilUsuario({ usuario, onNavigate }) {
  const [dadosPerfil, setDadosPerfil] = useState(null)
  const [fundo] = useState(gerarFundoBrilhos);
  useEffect(() => {
  try {
    const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
    const usuarioAtivo = usuario || usuarioSalvo;
    const emailChave = usuarioAtivo?.email || usuarioAtivo?.nome || usuarioAtivo?.username;

    // 1. TIRE o "if (!emailChave) return;" daqui!
    // 2. Só busque corte/parceria no localStorage se existir emailChave:
    const rawParceria = emailChave ? localStorage.getItem(`parceria_${emailChave}`) : null;
    const parceriaSalva = rawParceria ? JSON.parse(rawParceria) : null;

    const rawCorte = emailChave ? localStorage.getItem(`corte_${emailChave}`) : null;
    const corteSalva = rawCorte ? JSON.parse(rawCorte) : null;

    const temCorte = Boolean(corteSalva && (corteSalva.corte || corteSalva.nome));
    const temParceria = Boolean(parceriaSalva && (parceriaSalva.parceiro || parceriaSalva.nome));

    const nomeParceiro = temParceria ? (parceriaSalva.parceiro || parceriaSalva.nome) : 'Vínculo não selado';
    const corteNomePura = temCorte ? (corteSalva.corte || corteSalva.nome) : '';
    const nomeCorteCompleta = temCorte
      ? corteNomePura.startsWith('Corte')
        ? corteNomePura
        : `Corte ${corteNomePura}`
      : 'Ainda não revelada';
  

      const loreCortes = {
        'Corte Noturna': {
          descricao: 'A Corte Noturna divide-se entre as montanhas escarpadas da Cidade Escavada e a deslumbrante Velaris, a Cidade de Luz Estelas. É guiada pela lealdade inabalável, proteção secreta e magia estelar.',
          poder: 'Magia mental avançada, furtividade nas sombras e conexão com a luz das estrelas.',
        },
        'Corte Primaveril': {
          descricao: 'Banhada por prados eternamente verdes, sol acolhedor e flores que nunca murcham. A Corte Primaveril valoriza a harmonia, a renovação e a proteção tradicional da terra e dos inocentes.',
          poder: 'Manipulação da flora, cura natural e rajadas de energia vital.',
        },
        'Corte Estival': {
          descricao: 'Localizada nas regiões litorâneas mais quentes de Prythian, é famosa por suas praias cristalinas, comércio próspero, festivais vibrantes e amor pela liberdade marítima.',
          poder: 'Controle sobre as correntes oceânicas e calor radiante.',
        },
        'Corte Outonal': {
          descricao: 'Uma terra de florestas douradas e carmesim, marcada pela paixão intensa, ambição estratégica e o domínio ancestral das chamas.',
          poder: 'Pirocinese, resistência ao calor extremo e astúcia política.',
        },
        'Corte Invernal': {
          descricao: 'Coberta por neve intocada e montanhas geladas, preza pela honra férrea, disciplina silenciosa e resiliência diante das maiores tempestades.',
          poder: 'Criocinese, escudos glaciais e serenidade inabalável.',
        },
        'Corte Diurna': {
          descricao: 'Berço das maiores bibliotecas e do conhecimento milenar de Prythian, onde o brilho do sol ilumina a verdade e a quebra de feitiços.',
          poder: 'Manipulação da luz pura, dissipação de maldições e intelecto brilhante.',
        },
        'Corte Crepuscular': {
          descricao: 'O lar da aurora e da esperança, dedicado à cura profunda, à erudição e à busca incessante pela luz mesmo nos momentos mais sombrios.',
          poder: 'Feitiços avançados de cura, clarividência e energia da aurora.',
        },
        'Corte dos Pesadelos': {
          descricao: 'Esculpida nas profundezas da montanha, é um reino de intriga implacável, sobrevivência astuta e poder conquistado nas sombras.',
          poder: 'Domínio das sombras densas, intimidação e leitura de fraquezas.',
        },
      };

      const loreParceiros = {
        'Rhysand': {
          titulo: 'O Grão-Senhor da Noite',
          detalhe: 'Considerado o Grão-Senhor mais poderoso da história de Prythian. Sob uma fachada fria e calculadora de governante implacável, esconde um coração dedicado inteiramente a proteger Velaris e aqueles que ama.',
        },
        'Cassian': {
          titulo: 'General dos Exércitos Illyrianos',
          detalhe: 'Um guerreiro indomável de coração leal e espírito protetor, cuja força em batalha só é superada pela devoção incondicional à sua família escolhida.',
        },
        'Azriel': {
          titulo: 'O Encantador de Sombras',
          detalhe: 'Silencioso, observador e letal. Move-se entre as sombras para proteger os inocentes, guardando uma sensibilidade profunda por trás de seu olhar atento.',
        },
        'Lucien': {
          titulo: 'O Emissário Astuto',
          detalhe: 'Diplomata perspicaz e leal, capaz de navegar pelas cortes mais perigosas com inteligência afiada, coragem e um coração nobre.',
        },
        'Tamlin': {
          titulo: 'Grão-Senhor da Primavera',
          detalhe: 'Protetor feroz de seu território e de suas tradições, guiado por um instinto intenso de defesa e amor pela natureza selvagem.',
        },
        'Tarquin': {
          titulo: 'Grão-Senhor do Verão',
          detalhe: 'Visionário, justo e generoso, busca construir um reino onde todos vivam em igualdade sob o brilho do sol e a brisa do oceano.',
        },
        'Helion': {
          titulo: 'Grão-Senhor do Dia',
          detalhe: 'Carismático, brilhante e guardião dos maiores segredos arcanos de Prythian, iluminando qualquer ambiente com sua presença.',
        },
        'Kallias': {
          titulo: 'Grão-Senhor do Inverno',
          detalhe: 'Reservado e honrado, governa com sabedoria glacial e protege seu povo com uma lealdade silenciosa e inquebrável.',
        },
        'Feyre Archeron': {
          titulo: 'Grã-Senhora da Noite',
          detalhe: 'Sua alma é guiada pela arte, pela capacidade infinita de renascer das cinzas e pela coragem de transformar a dor na mais pura criação e liderança.',
        },
        'Nesta Archeron': {
          titulo: 'Rainha das Chamas e do Metal',
          detalhe: 'Você possui uma força de vontade indomável, uma muralha de aço contra traumas e uma intensidade feroz que reivindica o próprio destino a ferro e fogo.',
        },
        'Elain Archeron': {
          titulo: 'A Vidente Silenciosa',
          detalhe: 'Sob a aparente suavidade e o amor pelos jardins, reside uma intuição cortante e uma empatia silenciosa que enxerga além do véu do tempo.',
        },
        'Mor (Morrigan)': {
          titulo: 'A Grã-Dama da Verdade',
          detalhe: 'Você irradia verdade, uma alegria contagiante e um espírito inegociável que recusa correntes, lutando sempre pela autonomia e pela luz.',
        },
        'Amren': {
          titulo: 'A Criatura Milenar',
          detalhe: 'Sua essência é enigmática, milenar e dona de uma sabedoria cortante que impõe respeito absoluto em qualquer corte de Prythian.',
        },
        'Gwyn': {
          titulo: 'Sacerdotisa da Biblioteca',
          detalhe: 'Sua alma compartilha com Gwyn uma resiliência luminosa, o amor pelos segredos guardados entre livros antigos e a força de superar qualquer tempestade interior com graça e coragem.',
        },
        'Emerie': {
          titulo: 'Guerreira Illyriana',
          detalhe: 'Você reflete a garra, a solidariedade entre irmãs de alma, a habilidade de transformar cicatrizes em asas e a coragem inabalável de desafiar limites impostos.',
        }
      };

      const infoCorte = temCorte
        ? loreCortes[nomeCorteCompleta] || {
            descricao: 'Uma corte ancestral de Prythian marcada por magia única e tradições milenares.',
            poder: 'Afinidade elemental e força feérica.',
          }
        : {
            descricao: 'O Caldeirão ainda aguarda a tua presença. Realiza o Teste das Cortes para descobrir a qual reino de Prythian a tua alma pertence.',
            poder: 'Desconhecido — Aguardando o veredicto do Caldeirão.',
          };

      const infoParceiro = temParceria
        ? loreParceiros[nomeParceiro] || {
            titulo: parceriaSalva?.arcano || 'Vínculo Ancestral',
            detalhe: 'Uma alma ligada à tua pelas correntes indissolúveis do Caldeirão e das estrelas.',
          }
        : {
            titulo: 'Aguardando o chamado das estrelas',
            detalhe: 'O laço de parceria ainda não foi revelado. Realiza o Teste de Parceria para descobrir quem caminha ao teu lado em Prythian.',
          };

      setDadosPerfil({
        nome: usuarioAtivo?.nome || 'Guardiã de Prythian',
        email: usuarioAtivo?.email || 'guardia@velaris.com',
        temCorte,
        corte: nomeCorteCompleta,
        loreCorte: infoCorte,
        temParceria,
        parceiro: nomeParceiro,
        arcano: temParceria ? parceriaSalva?.arcano : '',
        loreParceiro: infoParceiro,
      });
    } catch (err) {
      console.error("Erro crítico ao carregar perfil:", err);
    }
  }, [usuario] );

  if (!dadosPerfil) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#0c031c', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c084fc', fontFamily: "'Cinzel', serif" }}>
        ✦ Tecendo o destino nas estrelas... ✦
      </div>
    );
  }

  const usuarioSalvoAtual = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
  const estaLogado = Boolean(usuario?.email || usuarioSalvoAtual?.email);

  const handleIrParaTeste = (destino) => {
  if (!estaLogado) {
    onNavigate?.('login');
    return;
  }
  onNavigate?.(destino);
};

 

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at 50% 15%, #230b45 0%, #0c031c 50%, #020005 100%)',
        overflowY: 'auto',
        overflowX: 'hidden',
        boxSizing: 'border-box',
        padding: '40px 64px',
        fontFamily: "'Cormorant Garamond', serif",
        color: '#f3e8ff',
        zIndex: 99,
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');`}</style>

<div aria-hidden="true" style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
  <motion.div
    animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.15, 1] }}
    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
    style={{ position: 'absolute', top: '-10%', left: '-8%', width: '45vw', height: '45vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(192,132,252,0.28) 0%, transparent 70%)', filter: 'blur(30px)' }}
  />
  <motion.div
    animate={{ opacity: [0.7, 0.3, 0.7], scale: [1.1, 0.95, 1.1] }}
    transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    style={{ position: 'absolute', bottom: '-12%', right: '-8%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,114,182,0.2) 0%, transparent 70%)', filter: 'blur(36px)' }}
  />

  {fundo.pontos.map((e) => (
    <motion.div
      key={e.id}
      animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.4, 0.7] }}
      transition={{ duration: e.duration, repeat: Infinity, delay: e.delay }}
      style={{ position: 'absolute', top: e.top, left: e.left, width: `${e.size}px`, height: `${e.size}px`, backgroundColor: '#ffffff', borderRadius: '50%', boxShadow: '0 0 12px #c084fc, 0 0 6px #ffffff' }}
    />
  ))}

  {fundo.brilhos.map((b) => (
    <motion.svg
      key={b.id}
      viewBox="0 0 20 20"
      animate={{ opacity: [0, 1, 0], scale: [0.3, 1.1, 0.3], rotate: [0, 45, 90] }}
      transition={{ duration: b.duration, repeat: Infinity, delay: b.delay, ease: 'easeInOut' }}
      style={{ position: 'absolute', top: b.top, left: b.left, width: b.size, height: b.size, filter: `drop-shadow(0 0 6px ${b.cor}) drop-shadow(0 0 2px #ffffff)` }}
    >
      <path d={CAMINHO_BRILHO} fill={b.cor} />
    </motion.svg>
  ))}

  {fundo.particulas.map((p) => (
    <motion.div
      key={p.id}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: '-110vh', x: p.deriva, opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
      style={{ position: 'absolute', top: '100%', left: p.left, width: `${p.size}px`, height: `${p.size}px`, borderRadius: '50%', backgroundColor: p.cor, boxShadow: `0 0 10px ${p.cor}, 0 0 4px #ffffff` }}
    />
  ))}
</div>

      {/* CABEÇALHO */}
      <header
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <button
          onClick={() => onNavigate?.('welcome')}
          style={{
            background: 'rgba(28, 12, 56, 0.85)',
            border: '1px solid rgba(192, 132, 252, 0.5)',
            color: '#e9d5ff',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '11px',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            fontWeight: '600',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.35)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(76, 29, 149, 0.9)';
            e.currentTarget.style.borderColor = '#c084fc';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(28, 12, 56, 0.85)';
            e.currentTarget.style.borderColor = 'rgba(192, 132, 252, 0.5)';
          }}
        >
          ← Voltar ao Início
        </button>

        <div
          style={{
            fontSize: '12px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: '#c084fc',
            fontFamily: "'Cinzel', serif",
            textShadow: '0 0 15px rgba(192, 132, 252, 0.9)',
          }}
        >
          ✦ CÂMARA PESSOAL DA(O) GUARDIÃ(O) ✦
        </div>
        <button
          onClick={() => onNavigate?.('sair')}
          style={{
            background: 'rgba(65, 14, 48, 0.85)',
            border: '1px solid rgba(244, 114, 182, 0.6)',
            color: '#fbcfe8',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '11px',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            fontWeight: '600',
            boxShadow: '0 0 20px rgba(244, 114, 182, 0.3)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(131, 24, 67, 0.95)';
            e.currentTarget.style.borderColor = '#f472b6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(65, 14, 48, 0.85)';
            e.currentTarget.style.borderColor = 'rgba(244, 114, 182, 0.6)';
          }}
        >
          Sair ✕
        </button>
      </header>

      {/* TÍTULO PRINCIPAL */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 20, marginBottom: '50px' }}>
        <h1
          style={{
            fontSize: '46px',
            fontWeight: '700',
            letterSpacing: '8px',
            color: '#ffffff',
            fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
            textShadow: '0 0 40px rgba(192, 132, 252, 0.95), 0 0 20px rgba(147, 51, 234, 0.8)',
            margin: '0 0 8px 0',
          }}
        >
          PERFIL DA GUARDIÃ
        </h1>
        <p
          style={{
            fontSize: '16px',
            color: 'rgba(233, 213, 255, 0.85)',
            letterSpacing: '1.5px',
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
          }}
        >
          {dadosPerfil?.temCorte && dadosPerfil?.temParceria
            ? '“O destino selou a sua ligação. A sua corte e o seu parceiro estão eternizados sob as estrelas de Velaris.”'
            : '“O seu destino ainda está a ser tecido pelas estrelas. Completa os rituais do Caldeirão para selar a sua identidade.”'}
        </p>
      </div>

      {/* SEÇÃO 1: CARTEIRINHA PRINCIPAL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: '920px',
          margin: '0 auto 60px auto',
          background: 'linear-gradient(135deg, rgba(24, 10, 50, 0.96) 0%, rgba(8, 3, 20, 0.99) 100%)',
          border: '2px solid rgba(192, 132, 252, 0.6)',
          borderRadius: '24px',
          boxShadow: '0 30px 90px rgba(0,0,0,0.95), 0 0 60px rgba(168, 85, 247, 0.45)',
          padding: '45px 50px',
          display: 'flex',
          gap: '45px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 20,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c084fc', fontFamily: "'Cinzel', serif", marginBottom: '6px' }}>
            ✦ IDENTIDADE REGISTRADA NO CALDEIRÃO ✦
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#ffffff', fontFamily: "'Cinzel', serif", margin: '0 0 4px 0', letterSpacing: '1.5px' }}>
            {dadosPerfil?.nome}
          </h2>
          <p style={{ fontSize: '14px', color: 'rgba(216, 180, 254, 0.75)', margin: '0 0 28px 0', letterSpacing: '1px' }}>
            {dadosPerfil?.email}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* CAIXA DA CORTE */}
            <div style={{ background: 'rgba(46, 16, 91, 0.85)', border: '1.5px solid rgba(168, 85, 247, 0.6)', borderRadius: '14px', padding: '16px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '10px', letterSpacing: '3px', color: '#d8b4fe', textTransform: 'uppercase', fontFamily: "'Cinzel', serif" }}>
                  Corte Afiliada
                </div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: dadosPerfil?.temCorte ? '#ffffff' : 'rgba(216, 180, 254, 0.6)', fontFamily: "'Cinzel', serif", marginTop: '6px', letterSpacing: '1.5px' }}>
                  {dadosPerfil?.corte}
                </div>
              </div>

              {dadosPerfil?.temCorte ? (
                <span style={{ fontSize: '11px', letterSpacing: '2px', color: '#c084fc', fontFamily: "'Cinzel', serif", fontWeight: '700' }}>
                  ✦ SELADA
                </span>
              ) : (
                <button
                  onClick={() => handleIrParaTeste?.('quiz')}
                  style={{
                    background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '10px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: "'Cinzel', serif",
                    fontWeight: '700',
                    boxShadow: '0 0 15px rgba(168, 85, 247, 0.6)',
                  }}
                >
                  Fazer Teste →
                </button>
              )}
            </div>

            {/* CAIXA DO PARCEIRO */}
            <div style={{ background: 'rgba(46, 16, 91, 0.85)', border: '1.5px solid rgba(168, 85, 247, 0.6)', borderRadius: '14px', padding: '16px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '10px', letterSpacing: '3px', color: '#d8b4fe', textTransform: 'uppercase', fontFamily: "'Cinzel', serif" }}>
                  Vínculo Ancestral
                </div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: dadosPerfil?.temParceria ? '#ffffff' : 'rgba(216, 180, 254, 0.6)', fontFamily: "'Cinzel', serif", marginTop: '6px', letterSpacing: '1.5px' }}>
                  {dadosPerfil?.parceiro}
                </div>
              </div>

              {dadosPerfil?.temParceria ? (
                <span style={{ fontSize: '11px', letterSpacing: '2px', color: '#c084fc', fontFamily: "'Cinzel', serif", fontWeight: '700' }}>
                  ✦ SELADO
                </span>
              ) : (
                <button
                  onClick={() => handleIrParaTeste?.('parceria-lobby')}
                  style={{
                    background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '10px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: "'Cinzel', serif",
                    fontWeight: '700',
                    boxShadow: '0 0 15px rgba(168, 85, 247, 0.6)',
                  }}
                >
                  Fazer Teste →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CARTÃO COM O VETOR DETALHADO DA CORTE */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: '215px', height: '290px', borderRadius: '16px', border: '2.5px solid #c084fc', background: 'radial-gradient(circle, #3b116b 0%, #0a0316 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', boxShadow: '0 0 30px rgba(168,85,247,0.6)' }}>
            <div style={{ marginBottom: '16px' }}>
              <VetorSimboloCorte nomeCorte={dadosPerfil?.temCorte ? dadosPerfil?.corte : ''} />
            </div>
            <div style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: '#ffffff', letterSpacing: '2px', fontWeight: '700' }}>
              {dadosPerfil?.temCorte ? dadosPerfil?.corte : 'Corte Pendente'}
            </div>
            <div style={{ fontSize: '11px', fontFamily: "'Cormorant Garamond', serif", color: 'rgba(216, 180, 254, 0.85)', fontStyle: 'italic', marginTop: '6px' }}>
              {dadosPerfil?.temCorte ? '✦ Emblema Sagrado ✦' : '✦ Aguardando Ritual ✦'}
            </div>
          </div>
        </div>
      </motion.div>

      {/* SEÇÃO 2: DETALHES DA CORTE (SCROLL) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          maxWidth: '920px',
          margin: '0 auto 40px auto',
          background: 'rgba(18, 8, 38, 0.9)',
          border: '1.5px solid rgba(192, 132, 252, 0.4)',
          borderRadius: '20px',
          padding: '40px 50px',
          position: 'relative',
          zIndex: 20,
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        }}
      >
        <h3 style={{ fontSize: '26px', fontFamily: "'Cinzel', serif", color: '#c084fc', marginBottom: '16px', letterSpacing: '2px', textShadow: '0 0 10px rgba(192,132,252,0.6)' }}>
          {dadosPerfil?.temCorte ? `✦ A Essência da ${dadosPerfil?.corte}` : '✦ A Essência da sua Corte'}
        </h3>
        <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#f3e8ff', marginBottom: '16px' }}>
          {dadosPerfil?.loreCorte.descricao}
        </p>
        <div style={{ fontSize: '15px', color: '#e9d5ff', fontStyle: 'italic', borderLeft: '3px solid #c084fc', paddingLeft: '15px' }}>
          <strong>Poder Feérico Dominante:</strong> {dadosPerfil?.loreCorte.poder}
        </div>
      </motion.div>

      {/* SEÇÃO 3: DETALHES DO PARCEIRO (SCROLL) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          maxWidth: '920px',
          margin: '0 auto 80px auto',
          background: 'rgba(18, 8, 38, 0.9)',
          border: '1.5px solid rgba(192, 132, 252, 0.4)',
          borderRadius: '20px',
          padding: '40px 50px',
          position: 'relative',
          zIndex: 20,
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        }}
      >
        <h3 style={{ fontSize: '26px', fontFamily: "'Cinzel', serif", color: '#c084fc', marginBottom: '16px', letterSpacing: '2px', textShadow: '0 0 10px rgba(192,132,252,0.6)' }}>
          {dadosPerfil?.temParceria ? `✦ O Vínculo Eterno: ${dadosPerfil?.parceiro}` : '✦ O seu Vínculo Ancestral'}
        </h3>
        <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#f3e8ff', marginBottom: '16px' }}>
          {dadosPerfil?.loreParceiro.detalhe}
        </p>
        <div style={{ fontSize: '15px', color: '#e9d5ff', fontStyle: 'italic', borderLeft: '3px solid #c084fc', paddingLeft: '15px' }}>
          <strong>Título Ancestral:</strong> {dadosPerfil?.loreParceiro.titulo}
        </div>
      </motion.div>
    </div>
  );
}