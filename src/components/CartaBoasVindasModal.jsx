import React from 'react';
import { motion } from 'framer-motion';

export function CartaBoasVindasModal({ nomeUtilizador, onClose }) {
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 100,
            backgroundColor: 'rgba(3, 1, 8, 0.85)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{
                    width: '100%', maxWidth: '600px',
                    background: 'linear-gradient(180deg, #190c32 0%, #05020f 100%)',
                    border: '2px solid rgba(192, 132, 252, 0.6)',
                    borderRadius: '24px', padding: '40px',
                    boxShadow: '0 0 50px rgba(168, 85, 247, 0.5)',
                    textAlign: 'center', color: '#ffffff',
                    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
                    position: 'relative', boxSizing: 'border-box'
                }}
            >
                {/* Botão de Fechar */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: '16px', right: '20px',
                        background: 'none', border: 'none', color: '#f3e8ff',
                        fontSize: '22px', cursor: 'pointer', fontFamily: "'Cinzel', serif"
                    }}
                >
                    ✕
                </button>

                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '12px', letterSpacing: '4px', color: '#d8b4fe', textTransform: 'uppercase', marginBottom: '10px' }}>
                    ✦ Magic World of Prythian ✦
                </div>

                <h1 style={{ fontFamily: "'Cinzel Decorative', 'Cinzel', serif", fontSize: '26px', color: '#ffffff', margin: '15px 0', textShadow: '0 0 20px rgba(192, 132, 252, 0.8)' }}>
                    Seja Bem-Vindo(a), {nomeUtilizador}!
                </h1>

                <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#f3e8ff', marginBottom: '18px', fontWeight: '400' }}>
                    A sua jornada através da Muralha começou. Aqui, nas terras mágicas de Prythian, um vasto universo de segredos e alianças aguarda por você.
                </p>

                <div style={{ color: '#c084fc', fontSize: '18px', margin: '15px 0' }}>☽ ✦ ☾</div>

                <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#e9d5ff', marginBottom: '28px', fontWeight: '400' }}>
                    Descubra qual a sua verdadeira <strong>Corte</strong>, revele o seu par ideal no <strong>Teste de Parceria</strong>, explore a galeria com os <strong>personagens</strong> marcantes e desvende mistérios e <strong>curiosidades sobre todo o universo</strong> literário.
                </p>

                <button
                    onClick={onClose}
                    style={{
                        background: 'linear-gradient(135deg, #c084fc 0%, #9333ea 100%)',
                        color: '#ffffff', border: 'none', padding: '14px 32px',
                        borderRadius: '12px', fontFamily: "'Cinzel', serif", fontSize: '13px',
                        fontWeight: '700', letterSpacing: '2px', cursor: 'pointer',
                        boxShadow: '0 0 25px rgba(192, 132, 252, 0.6)'
                    }}
                >
                    ✦ Iniciar Aventura ✦
                </button>
            </motion.div>
        </div>
    );
}