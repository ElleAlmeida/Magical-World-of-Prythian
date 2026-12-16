import React from 'react';
import { motion } from 'framer-motion';

const EMAIL_CONTATO = 'ellealmeidainacio@gmail.com'; // <-- troque pelo seu e-mail de contato

export function AvisoFaModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        boxSizing: 'border-box',
        background: 'rgba(3, 1, 8, 0.72)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
          padding: '38px 40px 34px',
          textAlign: 'center',
          color: '#f3e8ff',
          background: 'linear-gradient(160deg, rgba(36, 16, 72, 0.97) 0%, rgba(14, 6, 32, 0.98) 100%)',
          border: '1.5px solid rgba(196, 181, 253, 0.55)',
          borderRadius: '18px',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.85), 0 0 45px rgba(168, 85, 247, 0.35), inset 0 0 30px rgba(168, 85, 247, 0.12)',
        }}
      >
        <div
          style={{
            fontSize: '12px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: '#c4b5fd',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            marginBottom: '10px',
          }}
        >
          ✦ Aviso aos Viajantes ✦
        </div>

        <h2
          style={{
            margin: '0 0 22px 0',
            fontSize: '26px',
            letterSpacing: '3px',
            color: '#ffffff',
            fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
            textShadow: '0 0 22px rgba(168, 85, 247, 0.65)',
          }}
        >
          Projeto de Fã
        </h2>

        <div style={{ width: '70px', height: '1px', margin: '0 auto 22px', background: 'linear-gradient(90deg, transparent, #c4b5fd, transparent)' }} />

        <p style={{ margin: '0 0 16px 0', fontSize: '19px', lineHeight: 1.65, fontWeight: 600, fontFamily: "'Cormorant Garamond', serif", color: 'rgba(243, 232, 255, 0.95)' }}>
          Este é um projeto de fã, sem fins lucrativos e não oficial, criado por admiração ao universo de <em>A Court of Thorns and Roses</em>. Prythian, seus personagens e todo o seu mundo pertencem a <strong style={{ color: '#d8b4fe' }}>Sarah J. Maas</strong> e à sua editora. Este site não possui qualquer vínculo com eles. Cuidado com <strong style={{ color: '#d8b4fe' }}>SPOILERS</strong>! A página contém histórias do Universo e dos personagens.
        </p>

        <p style={{ margin: '0 0 24px 0', fontSize: '19px', lineHeight: 1.65, fontWeight: 600, fontFamily: "'Cormorant Garamond', serif", color: 'rgba(243, 232, 255, 0.95)' }}>
          Algumas imagens são fanarts de artistas independentes, coletadas na internet e editadas com ferramentas de IA, e não são de autoria do site. Se você é o criador de alguma imagem e deseja crédito ou remoção, escreva para{''}
          <a href={`mailto:${EMAIL_CONTATO}`} style={{ color: '#d8b4fe', textDecoration: 'underline' }}>{EMAIL_CONTATO}</a>.
        </p>

        <button
          type="button"
          onClick={onClose}
          style={{
            background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
            color: '#ffffff',
            border: 'none',
            padding: '13px 40px',
            borderRadius: '8px',
            fontSize: '12px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            boxShadow: '0 0 25px rgba(168, 85, 247, 0.65)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Entendi ✦
        </button>
      </motion.div>
    </motion.div>
  );
}
