import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import irmasArcheron from '/assets/IrmãsArcheron.png';
import fundoQuiz from '/assets/FundoparaasirmãsArcheron.jpg';
import { useIsMobile } from '../hooks/useMediaQuery';

export function QuizPrythian({ onNavigate }) {
  const isMobile = useIsMobile();
  const [bloqueado, setBloqueado] = useState(false);
  const [corteAnterior, setCorteAnterior] = useState('');

  useEffect(() => {
    const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
    const emailChave = usuarioSalvo?.email || usuarioSalvo?.nome || usuarioSalvo?.username;

    if (emailChave) {
      const corteFeita = localStorage.getItem(`corte_${emailChave}`);
      if (corteFeita) {
        try {
          const dados = JSON.parse(corteFeita);
          setCorteAnterior(dados.corte || dados.nome || 'Prythian');
        } catch (e) {
          setCorteAnterior('Prythian');
        }
        setBloqueado(true);
      }
    }
  }, []);

  // SE JÁ TIVER FEITO O TESTE, EXIBE A CAIXA ELEGANTE DE AVISO (SEM ENTRAR NO QUIZ)
  if (bloqueado) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100dvh',
          background: 'radial-gradient(circle at 50% 15%, #230b45 0%, #0c031c 50%, #020005 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f3e8ff',
          fontFamily: "'Cormorant Garamond', serif",
          padding: '20px',
          boxSizing: 'border-box',
          overflowY: 'auto',
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            background: 'rgba(18, 10, 42, 0.92)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(192, 132, 252, 0.6)',
            borderRadius: '20px',
            padding: 'clamp(24px, 5vw, 40px)',
            boxSizing: 'border-box',
            textAlign: 'center',
            boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(168, 85, 247, 0.4)',
          }}
        >
          <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#c084fc', fontFamily: "'Cinzel', serif", marginBottom: '10px' }}>
            ✦ VEREDICTO JÁ SELADO ✦
          </div>
          <h2 style={{ fontSize: 'clamp(20px, 4.5vw, 26px)', color: '#ffffff', fontFamily: "'Cinzel', serif", marginBottom: '16px' }}>
            O Caldeirão não repete rituais
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(233, 213, 255, 0.9)', lineHeight: '1.6', marginBottom: '30px' }}>
            A tua alma já foi reivindicada pela <strong style={{ color: '#c084fc' }}>{corteAnterior}</strong>. O destino em Prythian é irrevogável e eterno.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onNavigate?.('perfil')}
              style={{
                background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '8px',
                fontSize: '11px',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                fontWeight: '700',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)',
              }}
            >
              Ver no Perfil ✦
            </button>
            <button
              onClick={() => onNavigate?.('welcome')}
              style={{
                background: 'rgba(28, 12, 56, 0.85)',
                border: '1px solid rgba(192, 132, 252, 0.5)',
                color: '#e9d5ff',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '11px',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                fontWeight: '600',
              }}
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="qz-raiz"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100dvh',
        background: `url(${fundoQuiz}) center/cover no-repeat`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#f3e8ff',
        fontFamily: "'Cormorant Garamond', serif",
        overflowX: 'hidden',
        overflowY: isMobile ? 'auto' : 'hidden',
        boxSizing: 'border-box',
        padding: 'clamp(16px, 4vw, 64px)',
        zIndex: 100,
      }}
    >
      <style>{`
        /* Tablet, notebook e Windows: menos espaço em cima */
        @media (min-width: 768px) {
          .qz-raiz { padding-top: clamp(10px, 1.6vh, 20px) !important; }
        }
        /* Tablet */
        @media (min-width: 768px) and (max-width: 1280px) {
          .qz-raiz { overflow-y: auto !important; }
          .qz-nav { gap: 22px !important; letter-spacing: 1.5px !important; }
          .qz-card { max-width: 480px !important; padding: 32px 30px !important; }
          .qz-imagem { height: 80dvh !important; right: -30px !important; bottom: 0 !important; opacity: 0.85 !important; }
        }
        /* Telas baixas (Windows com zoom/escala de 125% ou 150%) */
        @media (min-width: 768px) and (max-height: 780px) {
          .qz-card { padding: 28px 36px !important; }
          .qz-titulo { font-size: clamp(26px, 3.4vw, 38px) !important; margin-bottom: 12px !important; }
          .qz-texto { margin-bottom: 22px !important; line-height: 1.55 !important; }
        }
      `}</style>

      <header
        style={{
          position: 'relative',
          zIndex: 30,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <div
          onClick={() => onNavigate?.('welcome')}
          style={{
            fontSize: '18px',
            letterSpacing: '3.5px',
            fontWeight: '700',
            color: '#ffffff',
            fontFamily: "'Cinzel', serif",
            cursor: 'pointer',
            textShadow: '0 2px 10px rgba(0,0,0,0.9), 0 0 15px rgba(168, 85, 247, 0.8)',
          }}
        >
          VELARIS
        </div>

        {!isMobile && (
          <nav
            className="qz-nav"
            style={{
              display: 'flex',
              gap: '36px',
              fontSize: '12px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: '#ffffff',
              fontFamily: "'Cinzel', serif",
              fontWeight: '600',
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('cortes')}>Cortes</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('personagens')}>Personagens</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('universo')}>Universo</span>
          </nav>
        )}

        <span
          onClick={() => onNavigate?.('welcome')}
          style={{
            fontSize: '13px',
            letterSpacing: '2px',
            color: '#ffffff',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            textTransform: 'uppercase',
            fontWeight: '600',
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          Voltar
        </span>
      </header>

      <main
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          flex: 1,
          paddingBottom: '20px',
        }}
      >
        <motion.div
          className="qz-card"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: 'rgba(10, 5, 24, 0.78)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(196, 181, 253, 0.35)',
            borderRadius: '24px',
            padding: 'clamp(24px, 5vw, 50px)',
            maxWidth: '520px',
            width: '100%',
            boxSizing: 'border-box',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.85), inset 0 0 25px rgba(168, 85, 247, 0.2)',
            zIndex: 25,
          }}
        >
          <div
            style={{
              fontSize: '13px',
              letterSpacing: '5px',
              textTransform: 'uppercase',
              color: '#d8b4fe',
              marginBottom: '12px',
              fontWeight: '600',
              fontFamily: "'Cinzel', serif",
              textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            }}
          >
            ✦ Oráculo Ancestral ✦
          </div>

          <h1
            className="qz-titulo"
            style={{
              fontSize: 'clamp(28px, 6vw, 48px)',
              fontWeight: '700',
              letterSpacing: 'clamp(2px, 0.8vw, 4px)',
              margin: '0 0 20px 0',
              color: '#ffffff',
              fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
              textShadow: '0 2px 15px rgba(0,0,0,0.95), 0 0 25px rgba(168, 85, 247, 0.6)',
            }}
          >
            O Teste das Cortes
          </h1>

          <p
            className="qz-texto"
            style={{
              fontSize: 'clamp(15px, 2.2vw, 17px)',
              lineHeight: '1.7',
              color: '#f3e8ff',
              marginBottom: '35px',
              fontFamily: "'Cormorant Garamond', serif",
              textShadow: '0 2px 10px rgba(0,0,0,0.95)',
            }}
          >
            Responda às revelações do Caldeirão. Descubra a qual Corte de Prythian a sua alma pertence, qual a magnitude do seu poder feérico e quem caminha ao seu lado nas sombras.
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('quiz-perguntas');
            }}
            style={{
              background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '16px 36px',
              borderRadius: '8px',
              fontSize: '13px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 0 25px rgba(168, 85, 247, 0.7)',
              fontFamily: "'Cinzel', serif",
              fontWeight: '700',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Começar Perguntas
          </button>
        </motion.div>

        <motion.div
          className="qz-imagem"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          style={{
            position: 'absolute',
            right: isMobile ? '-15%' : '-20px',
            bottom: isMobile ? 0 : '-70px',
            height: isMobile ? '70dvh' : '110dvh',
            display: 'flex',
            alignItems: 'flex-end',
            opacity: isMobile ? 0.5 : 1,
            pointerEvents: 'none',
            zIndex: 15,
          }}
        >
          <img
            src={irmasArcheron}
            alt="As Irmãs Archeron"
            style={{
              height: '100%',
              maxWidth: '100vw',
              objectFit: 'contain',
              mixBlendMode: 'lighten',
              filter: 'drop-shadow(-20px 10px 30px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 35px rgba(168, 85, 247, 0.4))',
            }}
          />
        </motion.div>
      </main>

      {!isMobile && (
        <footer
          style={{
            position: 'relative',
            zIndex: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            letterSpacing: '2px',
            color: 'rgba(255, 255, 255, 0.75)',
            fontFamily: "'Cinzel', serif",
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
          }}
        >
          <span>• PRYTHIAN INTERACTIVE EXPERIENCE •</span>
          <span>SELECIONE COM SABEDORIA</span>
        </footer>
      )}
    </div>
  );
}
