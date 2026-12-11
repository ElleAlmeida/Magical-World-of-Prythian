import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VersoCartaTarot } from '../components/VersoCartaTarot';
import { CARTAS_ACOTAR } from '../data/cartasAcotar';
import { getSignificado, POSICOES } from '../data/significadosCartas';

const fonteTitulo = "'Cinzel', serif";
const fonteTexto = "'Cormorant Garamond', serif";

const TEMA_PADRAO = { corPrincipal: '#d8b4fe', borda: '#4c1d95', brilho: 'rgba(168, 85, 247, 0.7)' };
const QTD_LEQUE = 12; // quantas cartas aparecem no leque

const embaralhar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* =========================================================
   CARTA (verso / frente com flip)
   ========================================================= */
function Carta({ carta, virada = false, altura = '100%', pulsando = false }) {
  const tema = carta?.tema || TEMA_PADRAO;
  return (
    <div style={{ height: altura, aspectRatio: '2 / 3', perspective: 1200, position: 'relative' }}>
      <motion.div
        animate={{ rotateY: virada ? 180 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d', position: 'relative' }}
      >
        {/* VERSO */}
        <motion.div
          animate={pulsando ? { boxShadow: [`0 0 14px ${tema.brilho}`, `0 0 40px ${tema.brilho}`, `0 0 14px ${tema.brilho}`] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 14, overflow: 'hidden',
            boxShadow: `0 12px 30px rgba(0,0,0,0.85), 0 0 14px ${tema.brilho}`,
          }}
        >
          <VersoCartaTarot corBorda={tema.borda} />
        </motion.div>

        {/* FRENTE */}
        <div
          style={{
            position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
            borderRadius: 14, overflow: 'hidden', background: '#07030f',
            border: `4px solid ${tema.borda}`,
            boxShadow: `0 0 50px ${tema.brilho}, 0 20px 40px rgba(0,0,0,0.9)`,
          }}
        >
          {carta && <img src={carta.imagem} alt={carta.arcano} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   FAÍSCAS AO REVELAR
   ========================================================= */
function Faiscas({ cor }) {
  const lista = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => {
        const ang = (i / 18) * Math.PI * 2;
        const dist = 110 + (i % 3) * 40;
        return { id: i, x: Math.cos(ang) * dist, y: Math.sin(ang) * dist, size: i % 2 ? 6 : 10 };
      }),
    []
  );
  return (
    <>
      {lista.map((f) => (
        <motion.div
          key={f.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.3 }}
          animate={{ opacity: 0, x: f.x, y: f.y, scale: 1.6, rotate: 180 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          style={{
            position: 'absolute', top: '50%', left: '50%', width: f.size, height: f.size, zIndex: 30, pointerEvents: 'none',
            backgroundColor: f.id % 2 ? '#fff' : cor, boxShadow: `0 0 18px ${cor}`,
            clipPath: 'polygon(50% 0%, 63% 37%, 100% 50%, 63% 63%, 50% 100%, 37% 63%, 0% 50%, 37% 37%)',
          }}
        />
      ))}
    </>
  );
}

/* =========================================================
   PÁGINA
   ========================================================= */
export function LeituraTarot({ onNavigate }) {
  const [etapa, setEtapa] = useState('intro'); // intro | embaralhando | escolha | mesa
  const [baralho, setBaralho] = useState(() => embaralhar(CARTAS_ACOTAR));
  const [escolhidas, setEscolhidas] = useState([]); // posições escolhidas no leque
  const [reveladas, setReveladas] = useState([false, false, false]);
  const [foco, setFoco] = useState(null);
  const [faisca, setFaisca] = useState(null);

  const leque = baralho.slice(0, QTD_LEQUE);
  const cartasLeitura = escolhidas.map((i) => leque[i]);
  const cartaFoco = foco !== null ? cartasLeitura[foco] : null;
  const tema = cartaFoco?.tema || TEMA_PADRAO;
  const totalReveladas = reveladas.filter(Boolean).length;
  const terminou = totalReveladas === 3;

  const estrelas = useMemo(
    () =>
      Array.from({ length: 70 }).map((_, i) => ({
        id: i, top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
        size: Math.random() * 2.4 + 0.8, duration: Math.random() * 3 + 2, delay: Math.random() * 3,
      })),
    []
  );

  // Embaralhando por ~2,4 segundos
  useEffect(() => {
    if (etapa !== 'embaralhando') return;
    const t = setTimeout(() => {
      setBaralho(embaralhar(CARTAS_ACOTAR));
      setEscolhidas([]);
      setEtapa('escolha');
    }, 2400);
    return () => clearTimeout(t);
  }, [etapa]);

  const escolher = (i) => {
    if (escolhidas.includes(i) || escolhidas.length >= 3) return;
    const novas = [...escolhidas, i];
    setEscolhidas(novas);
    if (novas.length === 3) setTimeout(() => setEtapa('mesa'), 900);
  };

  const clicarSlot = (slot) => {
    if (reveladas[slot]) {
      setFoco(slot);
      return;
    }
    if (slot !== totalReveladas) return; // revela na ordem: passado, presente, futuro
    const novas = [...reveladas];
    novas[slot] = true;
    setReveladas(novas);
    setFoco(slot);
    setFaisca({ slot, id: Date.now() });
    setTimeout(() => setFaisca(null), 1300);
  };

  const novaLeitura = () => {
    setBaralho(embaralhar(CARTAS_ACOTAR));
    setEscolhidas([]);
    setReveladas([false, false, false]);
    setFoco(null);
    setEtapa('intro');
  };

  const botaoStyle = {
    background: 'rgba(22, 10, 44, 0.8)', backdropFilter: 'blur(10px)', color: '#f3e8ff',
    border: '1px solid rgba(196, 181, 253, 0.65)', padding: '14px 34px', borderRadius: 6, fontSize: 13,
    letterSpacing: 3, textTransform: 'uppercase', cursor: 'pointer', fontFamily: fonteTitulo, fontWeight: 600,
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100, background: '#030108', color: '#f3e8ff', fontFamily: fonteTexto,
        display: 'flex', flexDirection: 'column', overflowX: 'hidden', overflowY: 'auto',
      }}
    >
      {/* ===== FUNDO: névoa da cor da carta em foco ===== */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}>
        <AnimatePresence>
          <motion.div
            key={cartaFoco ? cartaFoco.imagem : 'base'}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
            style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 55%, ${tema.brilho} 0%, transparent 65%)` }}
          />
        </AnimatePresence>
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', left: '50%', top: '50%', width: '80vmin', height: '80vmin', marginLeft: '-40vmin', marginTop: '-40vmin',
            borderRadius: '50%', background: `radial-gradient(circle, ${tema.brilho} 0%, transparent 70%)`, filter: 'blur(60px)',
          }}
        />
        {estrelas.map((s) => (
          <motion.div
            key={s.id}
            animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.5, 0.7] }}
            transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
            style={{
              position: 'absolute', top: s.top, left: s.left, width: s.size, height: s.size, borderRadius: '50%',
              backgroundColor: s.id % 3 === 0 ? tema.corPrincipal : '#fff', boxShadow: `0 0 ${s.size * 4}px ${tema.corPrincipal}`,
            }}
          />
        ))}
      </div>

      {/* ===== TOPO ===== */}
      <header style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 56px' }}>
        <span onClick={() => onNavigate?.('cartas')} style={{ fontFamily: fonteTitulo, fontSize: 13, letterSpacing: 2, cursor: 'pointer', color: 'rgba(216,180,254,0.9)' }}>
          ◄ CARTAS
        </span>
        <span style={{ fontFamily: fonteTitulo, fontSize: 13, letterSpacing: 5, color: tema.corPrincipal }}>— LEITURA DE TAROT —</span>
        <span style={{ width: 70 }} />
      </header>

      {/* ===== CONTEÚDO ===== */}
      <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 40px 30px' }}>
        <AnimatePresence mode="wait">

          {/* ---------- INTRO ---------- */}
          {etapa === 'intro' && (
            <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', height: '40vh', aspectRatio: '2 / 3', margin: '0 auto 40px' }}>
                {[4, 3, 2, 1, 0].map((n) => (
                  <div key={n} style={{ position: 'absolute', inset: 0, transform: `translate(${n * 5}px, ${-n * 5}px)` }}>
                    <Carta carta={null} altura="100%" pulsando={n === 0} />
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: fonteTitulo, fontSize: 13, letterSpacing: 5, color: '#d8b4fe', marginBottom: 14 }}>O SURIEL O AGUARDA</div>
              <p style={{ fontSize: 22, lineHeight: 1.6, maxWidth: 520, margin: '0 auto 30px', color: 'rgba(233,213,255,0.92)' }}>
                Concentre-se na sua pergunta e deixe as cartas escolherem você.
              </p>
              <button onClick={() => setEtapa('embaralhando')} style={botaoStyle}>Embaralhar</button>
            </motion.div>
          )}

          {/* ---------- EMBARALHANDO ---------- */}
          {etapa === 'embaralhando' && (
            <motion.div key="emb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', height: '40vh', aspectRatio: '2 / 3', margin: '0 auto 40px' }}>
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <motion.div
                    key={n}
                    animate={{ x: [0, n % 2 ? -140 : 140, 0], rotate: [0, n % 2 ? -12 : 12, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: n * 0.12, ease: 'easeInOut' }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Carta carta={null} altura="100%" />
                  </motion.div>
                ))}
              </div>
              <div style={{ fontFamily: fonteTitulo, fontSize: 14, letterSpacing: 4, color: '#d8b4fe' }}>EMBARALHANDO AS BRUMAS…</div>
            </motion.div>
          )}

          {/* ---------- ESCOLHA (LEQUE) ---------- */}
          {etapa === 'escolha' && (
            <motion.div key="escolha" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', width: '100%' }}>
              <p style={{ fontSize: 22, margin: '0 0 6px', color: 'rgba(233,213,255,0.95)' }}>Escolha três cartas que chamam por você.</p>
              <div style={{ fontFamily: fonteTitulo, fontSize: 14, letterSpacing: 6, color: '#d8b4fe', marginBottom: 20 }}>
                {[0, 1, 2].map((n) => (escolhidas.length > n ? '✦' : '◇')).join('  ')}
              </div>

              <div style={{ position: 'relative', height: '42vh', maxWidth: 1000, margin: '0 auto' }}>
                {leque.map((carta, i) => {
                  const t = i / (QTD_LEQUE - 1);
                  const angulo = -34 + t * 68;
                  const sel = escolhidas.includes(i);
                  return (
                    <motion.div
                      key={i}
                      onClick={() => escolher(i)}
                      initial={{ opacity: 0, y: 80 }}
                      animate={{ opacity: sel ? 0 : 1, y: sel ? -50 : 0, rotate: angulo }}
                      whileHover={sel ? {} : { y: -26 }}
                      transition={{ duration: 0.5, delay: sel ? 0 : i * 0.04 }}
                      style={{
                        position: 'absolute', left: '50%', bottom: 0, x: '-50%', height: '30vh', aspectRatio: '2 / 3',
                        transformOrigin: '50% 230%', cursor: sel ? 'default' : 'pointer', pointerEvents: sel ? 'none' : 'auto',
                      }}
                    >
                      <Carta carta={null} altura="100%" />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ---------- MESA (REVELAÇÃO) ---------- */}
          {etapa === 'mesa' && (
            <motion.div key="mesa" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '4vw' }}>
                {POSICOES.map((pos, slot) => (
                  <motion.div
                    key={pos.chave}
                    initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: slot * 0.25 }}
                    onClick={() => clicarSlot(slot)}
                    style={{ position: 'relative', cursor: reveladas[slot] || slot === totalReveladas ? 'pointer' : 'default' }}
                  >
                    <div style={{ fontFamily: fonteTitulo, fontSize: 13, letterSpacing: 5, marginBottom: 12, color: foco === slot ? tema.corPrincipal : 'rgba(216,180,254,0.75)' }}>
                      {pos.titulo}
                    </div>
                    <Carta carta={cartasLeitura[slot]} virada={reveladas[slot]} altura="40vh" pulsando={!reveladas[slot] && slot === totalReveladas} />
                    {faisca?.slot === slot && <Faiscas key={faisca.id} cor={tema.corPrincipal} />}
                    {!reveladas[slot] && slot === totalReveladas && (
                      <div style={{ marginTop: 12, fontFamily: fonteTitulo, fontSize: 11, letterSpacing: 3, color: '#d8b4fe' }}>TOQUE PARA REVELAR</div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* TEXTO DA CARTA EM FOCO */}
              <div style={{ minHeight: 170, marginTop: 28 }}>
                <AnimatePresence mode="wait">
                  {cartaFoco && (
                    <motion.div
                      key={foco + cartaFoco.imagem}
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                      style={{
                        maxWidth: 720, margin: '0 auto', padding: '20px 32px', boxSizing: 'border-box',
                        background: 'rgba(8, 3, 18, 0.72)', backdropFilter: 'blur(14px)', borderRadius: 16,
                        border: `1.5px solid ${tema.corPrincipal}77`, boxShadow: `0 0 35px ${tema.brilho}`,
                      }}
                    >
                      <div style={{ fontFamily: fonteTitulo, fontSize: 12, letterSpacing: 4, color: tema.corPrincipal }}>
                        {POSICOES[foco].titulo} • {POSICOES[foco].abertura.toUpperCase()}
                      </div>
                      <div style={{ fontFamily: "'Cinzel Decorative', 'Cinzel', serif", fontSize: 24, letterSpacing: 3, color: '#fff', margin: '8px 0 2px', textShadow: `0 0 20px ${tema.brilho}` }}>
                        {cartaFoco.arcano}
                      </div>
                      <div style={{ fontFamily: fonteTitulo, fontSize: 12, letterSpacing: 3, color: tema.corPrincipal, marginBottom: 12 }}>
                        ✦ {getSignificado(cartaFoco).palavra} ✦
                      </div>
                      <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'rgba(255,255,255,0.95)' }}>
                        {getSignificado(cartaFoco).significado}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MENSAGEM FINAL */}
              {terminou && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} style={{ marginTop: 24 }}>
                  <div style={{ fontFamily: fonteTitulo, fontSize: 13, letterSpacing: 4, color: '#e9d5ff', marginBottom: 8 }}>
                    {cartasLeitura.map((c) => getSignificado(c).palavra).join('  ✦  ')}
                  </div>
                  <p style={{ fontSize: 20, fontStyle: 'italic', color: 'rgba(233,213,255,0.9)', maxWidth: 640, margin: '0 auto 22px' }}>
                    O Suriel sussurra: o passado ensinou, o presente testa e o futuro espera. O caminho, porém, só você pode escolher.
                  </p>
                  <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
                    <button onClick={novaLeitura} style={botaoStyle}>Nova leitura</button>
                    <button onClick={() => onNavigate?.('cartas')} style={{ ...botaoStyle, background: 'transparent' }}>Voltar às cartas</button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
