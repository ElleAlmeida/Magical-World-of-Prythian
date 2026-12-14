import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import caldeiraoImg from '/assets/CaldeirãoPrythian.png';
import mascaraImg from '/assets/Mascara.png';
import atroadoraImg from '/assets/Atroadora.png';
import coroaImg from '/assets/Coroa.png';
import harpaImg from '/assets/Harpa.png';
import { useIsMobile } from '../hooks/useMediaQuery';

const fonteTitulo = "'Cinzel', serif";
const fonteTexto = "'Cormorant Garamond', serif";

/* =========================================================
   FUNDO BRILHANTE (usa as cores do tesouro)
   ========================================================= */
function FundoBrilhante({ cor, corSec, intensidade = 1, qtd = 30 }) {
  const estrelas = useMemo(
    () =>
      Array.from({ length: qtd }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.6 + 0.8,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 3,
      })),
    [qtd]
  );

  return (
    <div
      style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
        opacity: intensidade, transition: 'opacity 0.5s ease',
      }}
    >
      {/* névoa de cor */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 55%, ${cor}55 0%, ${cor}22 38%, transparent 72%)` }} />
      {/* luz do chão */}
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 55%, ${corSec}26 100%)` }} />
      {/* orbe pulsante */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.95, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', left: '50%', top: '50%',
          width: '70vmin', height: '70vmin', marginLeft: '-35vmin', marginTop: '-35vmin',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${cor}99 0%, ${corSec}33 45%, transparent 72%)`,
          filter: 'blur(50px)',
        }}
      />
      {/* estrelas */}
      {estrelas.map((s) => (
        <motion.div
          key={s.id}
          animate={{ opacity: [0.15, 1, 0.15], scale: [0.7, 1.5, 0.7] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: s.top, left: s.left,
            width: s.size, height: s.size, borderRadius: '50%',
            backgroundColor: s.id % 3 === 0 ? corSec : '#ffffff',
            boxShadow: `0 0 ${s.size * 4}px ${cor}`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   IMAGEM DO TESOURO (um só componente para todos)
   ========================================================= */
function ImagemTesouro({ t, altura, pagina }) {
  // Ainda sem imagem: mostra um círculo brilhante com o número
  if (!t.imagem) {
    return (
      <div style={{ height: altura, aspectRatio: '1', maxWidth: '90%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'height 0.5s ease' }}>
        <div style={{
          width: '70%', aspectRatio: '1', borderRadius: '50%', border: `2px solid ${t.cor}`,
          boxShadow: `0 0 40px ${t.cor}, inset 0 0 40px ${t.cor}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: fonteTitulo, fontSize: 48, color: '#fff',
        }}>
          {t.numero}
        </div>
      </div>
    );
  }

  return (
    <motion.img
      src={t.imagem}
      alt={t.nome}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        height: altura,
        maxWidth: '92%',
        objectFit: 'contain',
        scale: (pagina && t.escalaPagina) || t.escala || 1,
        mixBlendMode: t.blend || 'normal',
        filter: `drop-shadow(0 0 22px ${t.cor}cc) drop-shadow(0 0 50px ${t.corSec}66)`,
        transition: 'height 0.5s ease',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    />
  );
}

/* =========================================================
   DADOS
   imagem: a imagem importada lá em cima (ou null se não tiver)
   escala: aumenta/diminui só essa imagem (1 = normal, 1.3 = 30% maior)
   blend:  'screen' tira fundo escuro; apague a linha se a imagem já for transparente
   ========================================================= */
const tesourosData = [
  {
    id: 'caldeirao', numero: 'I', nome: 'O CALDEIRÃO', apelido: '✦ A ORIGEM DE TODA A MAGIA ✦',
    cor: '#a78bfa', corSec: '#38bdf8',
    imagem: caldeiraoImg, escala: 1, escalaPagina: 1.35,
    descricao: 'Forjado antes de existir memória, o Caldeirão é a fonte primordial da magia de Prythian.',
    poder: 'Remodelar corpos, dons e destinos.', relacao: 'Reivindicado pelo Rei de Hybern.',
  },
  {
    id: 'atroadora', numero: 'II', nome: 'ATROADORA • GWASSEG', apelido: '✦ A ESPADA FORJADA PELA SENHORA DA MORTE ✦',
    cor: '#cbd5e1', corSec: '#7dd3fc',
    imagem: atroadoraImg, escala: 1, escalaPagina: 1.25,
    descricao: 'A espada lendária que Nestha forjou nas profundezas da Casa do Vento, imbuída com a sua fúria e dotada de uma lâmina implacável.',
    poder: 'Uma lâmina implacável, alimentada pela fúria da sua criadora.',
    relacao: 'Pertence a Nestha Archeron, a Senhora da Morte.',
  },
  {
    id: 'mascara', numero: 'III', nome: 'A MÁSCARA', apelido: '✦ MÁSCARA DA MORTE ✦',
    cor: '#f87171', corSec: '#fbbf24',
    imagem: mascaraImg, escala: 1, escalaPagina: 1.35,
    descricao: 'Moldada a partir do rosto de um rei há muito tempo esquecido. Quem a veste pode invocar os mortos, comandá-los para que marchem de acordo com a sua vontade',
    poder: 'Invocar os Mortos.', relacao: 'Peça temida por todas as cortes.',
  },
  {
    id: 'coroa', numero: 'IV', nome: 'A COROA', apelido: '✦ O PESO DO PODER ✦',
    cor: '#fbbf24', corSec: '#fde68a',
    imagem: coroaImg, escala: 1, escalaPagina: 1.35,
    descricao: 'Pode Influenciar qualquer um, perfurar até mesmo o mais poderoso dos escudos mentais.',
    poder: 'Pode obrigar os inimigos a fazer sua vontade.',
    relacao: 'Cobiçada por Briallyn.',
  },
  {
    id: 'harpa', numero: 'V', nome: 'A HARPA', apelido: '✦ ABRIDORA DE PORTAS ✦',
    cor: '#7dd3fc', corSec: '#e0f2fe',
    imagem: harpaImg, escala: 1, escalaPagina: 1.25,
    descricao: 'Pode abrir qualquer porta, física ou não.',
    poder: 'Pode abrir portas entre mundos.', relacao: 'Temida por todas as cortes.',
  },
];

/* =========================================================
   PÁGINA
   ========================================================= */
export function TesourosNefastos({ onNavigate }) {
  const isMobile = useIsMobile();
  const [ativoId, setAtivoId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const ativo = tesourosData.find((t) => t.id === ativoId);

  return (
    <div style={{ position: 'fixed', inset: 0, height: '100dvh', zIndex: 100, background: '#030108', color: '#f3e8ff', fontFamily: fonteTexto, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* FUNDO DA PÁGINA DO TESOURO (cor do tesouro escolhido) */}
      {ativo && (
        <motion.div
          key={ativo.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <FundoBrilhante cor={ativo.cor} corSec={ativo.corSec} qtd={45} />
        </motion.div>
      )}

      {/* TOPO */}
      <div
        style={{ position: 'relative', padding: isMobile ? '16px 20px' : '24px 56px', fontFamily: fonteTitulo, letterSpacing: 2, fontSize: 13, cursor: 'pointer', color: 'rgba(216,180,254,0.9)', zIndex: 5 }}
        onClick={() => (ativo ? setAtivoId(null) : onNavigate?.('welcome'))}
      >
        {ativo ? '◄ TESOUROS' : '◄ INÍCIO'}
      </div>

      {/* ============ TELA DIVIDIDA ============ */}
      {!ativo && (
        <div
          style={{
            position: 'relative', flex: 1, display: 'flex', minHeight: 0,
            flexDirection: isMobile ? 'column' : 'row',
            overflowY: isMobile ? 'auto' : 'hidden',
          }}
        >
          {tesourosData.map((t) => {
            // no celular/tablet de toque não usamos o efeito de hover
            const hover = !isMobile && hoverId === t.id;
            return (
              <div
                key={t.id}
                onMouseEnter={() => setHoverId(t.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => setAtivoId(t.id)}
                style={{
                  position: 'relative', overflow: 'hidden', cursor: 'pointer',
                  flex: isMobile ? '0 0 38dvh' : (hover ? 1.8 : 1),
                  transition: 'flex 0.5s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRight: isMobile ? 'none' : '1px solid rgba(196,181,253,0.18)',
                  borderBottom: isMobile ? '1px solid rgba(196,181,253,0.18)' : 'none',
                }}
              >
                <FundoBrilhante cor={t.cor} corSec={t.corSec} intensidade={hover || isMobile ? 1 : 0.55} qtd={14} />

                <ImagemTesouro t={t} altura={isMobile ? '24dvh' : (hover ? '68vh' : '60vh')} />

                {/* NOME POR CIMA DA IMAGEM */}
                <div
                  style={{
                    position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 12px 28px',
                    textAlign: 'center',
                    background: 'linear-gradient(to top, rgba(3,1,8,0.92) 0%, rgba(3,1,8,0.55) 50%, transparent 100%)',
                  }}
                >
                  <div style={{ fontFamily: fonteTitulo, fontSize: 12, letterSpacing: 4, color: t.corSec }}>{t.numero}</div>
                  <div style={{ fontFamily: fonteTitulo, fontWeight: 700, fontSize: isMobile ? 16 : 18, letterSpacing: 3, color: '#fff', textShadow: `0 0 20px ${t.cor}, 0 2px 10px #000` }}>
                    {t.nome}
                  </div>
                  <div style={{ marginTop: 6, fontFamily: fonteTitulo, fontSize: 12, letterSpacing: 2, color: t.corSec, opacity: (hover || isMobile) ? 1 : 0, transition: 'opacity 0.4s ease' }}>
                    REVELAR ▸
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============ PÁGINA DO TESOURO ============ */}
      {ativo && (
        <div
          style={{
            position: 'relative', flex: 1, display: 'flex', minHeight: 0,
            flexDirection: isMobile ? 'column-reverse' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
            padding: isMobile ? '0 20px 24px' : '0 56px',
            gap: isMobile ? 20 : 40,
            overflowY: isMobile ? 'auto' : 'visible',
          }}
        >

          {/* TEXTO À ESQUERDA (embaixo no celular) */}
          <motion.div
            key={ativo.id + '-texto'}
            initial={{ opacity: 0, x: isMobile ? 0 : -40, y: isMobile ? 30 : 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              width: isMobile ? '100%' : 420, flexShrink: 0, padding: '28px 30px', boxSizing: 'border-box',
              background: 'rgba(8, 3, 18, 0.72)', backdropFilter: 'blur(14px)',
              border: `1.5px solid ${ativo.cor}99`, borderRadius: 16,
              boxShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 35px ${ativo.cor}44`,
            }}
          >
            <div style={{ fontFamily: fonteTitulo, fontSize: 12, letterSpacing: 4, color: ativo.corSec }}>TESOURO {ativo.numero}</div>
            <h1 style={{ fontFamily: fonteTitulo, fontSize: 'clamp(22px, 5vw, 30px)', letterSpacing: 4, color: '#fff', margin: '10px 0 8px', textShadow: `0 0 25px ${ativo.cor}` }}>{ativo.nome}</h1>
            <div style={{ fontFamily: fonteTitulo, fontSize: 12, color: ativo.cor, marginBottom: 18 }}>{ativo.apelido}</div>
            <p style={{ fontSize: 19, lineHeight: 1.65 }}>{ativo.descricao}</p>
            <div style={{ color: ativo.cor, fontFamily: fonteTitulo, fontSize: 12, marginTop: 14 }}>PODER</div>
            <div style={{ fontSize: 17 }}>{ativo.poder}</div>
            <div style={{ color: ativo.cor, fontFamily: fonteTitulo, fontSize: 12, marginTop: 14 }}>LIGAÇÃO</div>
            <div style={{ fontSize: 17 }}>{ativo.relacao}</div>
          </motion.div>

          {/* TESOURO NO CENTRO (em cima no celular) */}
          <div
            style={{
              flex: isMobile ? '0 0 auto' : 1,
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              paddingTop: isMobile ? 8 : 0,
            }}
          >
            <ImagemTesouro t={ativo} altura={isMobile ? '36dvh' : '78vh'} pagina />
          </div>
        </div>
      )}
    </div>
  );
}
