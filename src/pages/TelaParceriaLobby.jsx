TelaParceriaLobby

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export function TelaParceriaLobby({ onNavigate }) {
  // useMemo evita recriar as estrelas (e mudar a posição delas) a cada re-render
  const estrelas = useMemo(
    () =>
      Array.from({ length: 110 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 3.5 + 1,
        duration: Math.random() * 2 + 1,
        delay: Math.random() * 2,
      })),
    []
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100dvh',
        backgroundColor: '#030107',
        backgroundImage: `linear-gradient(rgba(3, 1, 7, 0.75), rgba(5, 2, 15, 0.95)), url('/Noturna.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#f3e8ff',
        boxSizing: 'border-box',
        padding: '20px 20px 10px 20px',
        zIndex: 100,
        overflow: 'hidden',
      }}
    >
      {/* Estrelas cintilantes de fundo */}
      {estrelas.map((estrela) => (
        <motion.div
          key={estrela.id}
          animate={{ opacity: [0.1, 1, 0.1], scale: [0.6, 1.4, 0.6] }}
          transition={{ duration: estrela.duration, repeat: Infinity, delay: estrela.delay }}
          style={{
            position: 'fixed',
            top: estrela.top,
            left: estrela.left,
            width: `${estrela.size}px`,
            height: `${estrela.size}px`,
            backgroundColor: '#fff',
            borderRadius: '50%',
            boxShadow: '0 0 10px rgba(216, 180, 254, 0.95), 0 0 4px #fff',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      ))}

      {/* Cabeçalho do Lobby */}
      <header style={{ textAlign: 'center', zIndex: 10, marginTop: '5px' }}>
        <span style={{ fontSize: 'clamp(9px, 1.8vw, 11px)', letterSpacing: '3px', fontFamily: "'Cinzel', serif", color: '#d8b4fe', fontWeight: '700', textTransform: 'uppercase' }}>
          ✦ Cartas Ancestrais de Prythian ✦
        </span>
        <h1 style={{ fontSize: 'clamp(22px, 5vw, 30px)', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#ffffff', margin: '4px 0 0 0', textShadow: '0 0 25px rgba(168, 85, 247, 0.9)', letterSpacing: '2px' }}>
          O Teste de Parceria
        </h1>
      </header>

      {/* IMAGEM DOS BATBOYS TOCANDO O FUNDO */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          zIndex: 2,
          width: '100%',
          pointerEvents: 'none',
        }}
      >
        <motion.img
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          src="/assets/BatBoys.png"
          alt="Guerreiros Illyrianos de Prythian"
          style={{
            maxHeight: '85dvh',
            width: 'auto',
            maxWidth: 'min(900px, 100vw)',
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 0 45px rgba(168, 85, 247, 0.55)) drop-shadow(0 -20px 30px rgba(3,1,7,0.9))',
          }}
        />
      </div>

      {/* PAINEL INFERIOR COM TEXTO E BOTÕES SOBREPOSTOS */}
      <footer
        style={{
          width: '100%',
          maxWidth: '650px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
          marginBottom: '15px',
          gap: '10px',
          background: 'radial-gradient(circle, rgba(3, 1, 7, 0.88) 0%, rgba(3, 1, 7, 0.6) 70%, transparent 100%)',
          padding: '15px 20px',
          boxSizing: 'border-box',
          borderRadius: '20px',
          backdropFilter: 'blur(3px)',
        }}
      >
        <p style={{ fontSize: 'clamp(13px, 2.2vw, 14px)', lineHeight: '1.4', color: 'rgba(233, 213, 255, 0.95)', margin: 0, textAlign: 'center', fontFamily: "'Cormorant Garamond', serif", textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
          As sombras sussurram e as estrelas alinharam-se. Responda às provações do Caldeirão e descubra qual alma em Prythian está eternamente ligada à sua.
        </p>

        <button
          onClick={() => onNavigate?.('parceria-quiz')}
          style={{
            background: 'linear-gradient(135deg, #c084fc 0%, #9333ea 100%)',
            color: '#ffffff',
            border: 'none',
            padding: '12px 36px',
            borderRadius: '12px',
            fontSize: '11px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            fontWeight: '700',
            boxShadow: '0 0 30px rgba(192, 132, 252, 0.8), inset 0 0 12px rgba(255, 255, 255, 0.3)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Iniciar Teste de Parceria
        </button>

        <span
          onClick={() => onNavigate?.('welcome')}
          style={{ fontSize: '10px', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.65)', fontFamily: "'Cinzel', serif", cursor: 'pointer', textShadow: '0 2px 5px rgba(0,0,0,0.9)' }}
        >
          ← Retornar ao Início
        </span>
      </footer>
    </div>
  );
}
