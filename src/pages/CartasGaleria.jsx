import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartaTarotAnimada } from '../components/CartaTarotAnimada';
import { CARTAS_ACOTAR } from '../data/cartasAcotar';


export function CartasGaleria({ onNavigate }) {
  const [estrelas, setEstrelas] = useState([]);
  const [cartaSelecionada, setCartaSelecionada] = useState(null);

  useEffect(() => {
    const geradas = Array.from({ length: 130 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 0.8,
      duration: Math.random() * 3 + 1.5,
      delay: Math.random() * 3,
      cor: i % 4 === 0 ? '#d8b4fe' : i % 3 === 0 ? '#fbbf24' : '#ffffff',
    }));
    setEstrelas(geradas);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at 50% 30%, #26114a 0%, #100524 55%, #030108 100%)',
        overflowY: 'auto',
        overflowX: 'hidden',
        boxSizing: 'border-box',
        padding: '40px 64px',
        fontFamily: 'serif',
      }}
    >
      {/* CÉU ESTELAR DE FUNDO */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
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
            }}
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
          marginBottom: '50px',
        }}
      >
        <button
          onClick={() => onNavigate?.('welcome')}
          style={{
            background: 'rgba(22, 10, 44, 0.75)',
            border: '1px solid rgba(196, 181, 253, 0.45)',
            color: '#f3e8ff',
            padding: '10px 24px',
            borderRadius: '6px',
            fontSize: '12px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            fontWeight: '600',
          }}
        >
          ← Voltar ao Início
        </button>
        <button
        
        onClick={() => onNavigate?.('leitura')}
        style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.55), rgba(49, 46, 129, 0.75))',
          border: '1px solid rgba(196, 181, 253, 0.55)',
          color: '#f3e8ff',
          padding: '10px 24px',
          borderRadius: '6px',
          fontSize: '12px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          cursor: 'pointer',
          fontFamily: "'Cinzel', serif",
          fontWeight: '600',
          }}
          >
            ✦ Leitura de Tarot
            </button>

        <div
          style={{
            fontSize: '14px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: '#d8b4fe',
            fontFamily: "'Cinzel', serif",
          }}
        >
          Coleção Oficial de Prythian
        </div>
      </header>

      {/* TÍTULO */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 20, marginBottom: '60px' }}>
        <h1
          style={{
            fontSize: '48px',
            fontWeight: '700',
            letterSpacing: '8px',
            color: '#ffffff',
            fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
            textShadow: '0 0 30px rgba(168, 85, 247, 0.6)',
            margin: '0 0 12px 0',
          }}
        >
          CARTAS ANCESTRAIS
        </h1>
        <p
          style={{
            fontSize: '16px',
            color: 'rgba(233, 213, 255, 0.8)',
            letterSpacing: '1px',
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          Toque em qualquer carta para abrir a sua câmara de revelação e invocar a magia de Velaris.
        </p>
      </div>

      {/* GRADE DA GALERIA */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '50px 32px',
          justifyItems: 'center',
          paddingBottom: '80px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {CARTAS_ACOTAR.map((personagem) => (
          <CartaTarotAnimada
            key={personagem.id}
            personagem={personagem}
            onSelectCarta={(carta) => setCartaSelecionada(carta)}
          />
        ))}
      </div>

      {/* MODO PÁGINA DE REVELAÇÃO EM ECRÃ INTEIRO */}
      <AnimatePresence>
        {cartaSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              backgroundColor: 'rgba(4, 2, 10, 0.95)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* BOTÃO FECHAR */}
            <button
              onClick={() => setCartaSelecionada(null)}
              style={{
                position: 'absolute',
                top: '36px',
                right: '48px',
                background: 'rgba(139, 92, 246, 0.2)',
                border: '1px solid rgba(216, 180, 254, 0.5)',
                color: '#f3e8ff',
                padding: '10px 22px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                letterSpacing: '2px',
                fontSize: '13px',
                zIndex: 110,
              }}
            >
              ✕ Fechar Revelação
            </button>

            {/* JOGO DE LUZ DE FUNDO DINÂMICO USANDO A COR DO TEMA DO PERSONAGEM */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.12, 1] }}
              transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity } }}
              style={{
                position: 'absolute',
                width: '700px',
                height: '700px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${cartaSelecionada.tema?.brilho || 'rgba(216, 180, 254, 0.35)'} 0%, transparent 70%)`,
                filter: 'blur(65px)',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />

            {/* CARTA EM DESTAQUE ABSOLUTO NO FULLSCREEN */}
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <CartaTarotAnimada
                personagem={cartaSelecionada}
                forcarRevelada={true}
                modoFullscreen={true}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}