import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VersoCartaTarot } from './VersoCartaTarot';

export function CartaTarotAnimada({
  personagem,
  onSelectCarta,
  forcarRevelada = false,
  modoFullscreen = false,
}) {
  const [virada, setVirada] = useState(forcarRevelada);
  const [mostrarFaiscas, setMostrarFaiscas] = useState(forcarRevelada);

  const tema = personagem.tema || {
    corPrincipal: '#fde68a',
    borda: '#fbbf24',
    brilho: 'rgba(251, 191, 36, 0.9)',
    filtroImagem: 'none',
  };

  const lidarComClique = () => {
    if (!modoFullscreen) {
      onSelectCarta?.(personagem);
    } else {
      if (!virada) {
        setVirada(true);
        setMostrarFaiscas(true);
        setTimeout(() => setMostrarFaiscas(false), 1200);
      }
    }
  };

  const faiscas = Array.from({ length: 32 }).map((_, i) => {
    const angulo = (i / 32) * Math.PI * 2;
    const distancia = 170 + (i % 3) * 50;
    return {
      id: i,
      x: Math.cos(angulo) * distancia,
      y: Math.sin(angulo) * distancia,
      size: i % 2 === 0 ? 9 : 5,
      cor: i % 2 === 0 ? tema.corPrincipal : '#ffffff',
    };
  });

    // ESTRELAS QUE SAEM DE TRAS DA CARTA QUANDO ELA ESTA REVELADA
  const estrelasFundo = Array.from({ length: 22 }).map((_, i) => {
    const angulo = (i / 22) * Math.PI * 2 + (i % 3) * 0.2;
    const distancia = (modoFullscreen ? 230 : 160) + (i % 4) * 28;
    return {
      id: i,
      x: Math.cos(angulo) * distancia,
      y: Math.sin(angulo) * distancia,
      size: 8 + (i % 4) * 4,
      duracao: 3 + (i % 5) * 0.6,
      atraso: 0.7 + (i * 0.29) % 3,
      cor: i % 3 === 0 ? '#ffffff' : tema.corPrincipal,
    };
  });

  return (
    <div
      style={{
        position: 'relative',
        width: modoFullscreen ? '380px' : '260px',
        height: modoFullscreen ? '620px' : '390px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1500px',
        cursor: 'pointer',
      }}
      onClick={modoFullscreen ? lidarComClique : () => onSelectCarta?.(personagem)}
    >
      {/* FAÍSCAS TEMÁTICAS NO FLIP */}
      <AnimatePresence>
        {mostrarFaiscas &&
          faiscas.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.3 }}
              animate={{ opacity: 0, x: f.x, y: f.y, scale: 1.8, rotate: 180 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${f.size}px`,
                height: `${f.size}px`,
                backgroundColor: f.cor,
                clipPath: 'polygon(50% 0%, 63% 37%, 100% 50%, 63% 63%, 50% 100%, 37% 63%, 0% 50%, 37% 37%)',
                boxShadow: `0 0 22px ${f.cor}`,
                zIndex: 30,
                pointerEvents: 'none',
              }}
            />
          ))}
      </AnimatePresence>

      {/* ARCANO SUPERIOR */}
      {modoFullscreen && virada && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: -12, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            position: 'absolute',
            top: '10px',
            textAlign: 'center',
            zIndex: 25,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: tema.corPrincipal,
              fontFamily: "'Cinzel', serif",
              textShadow: `0 0 14px ${tema.brilho}`,
            }}
          >
            Carta Ancestral
          </div>
          <div
            style={{
              fontSize: '17px',
              fontWeight: '700',
              letterSpacing: '3px',
              color: tema.corPrincipal,
              fontFamily: "'Cinzel', serif",
              marginTop: '2px',
              textShadow: `0 0 20px ${tema.brilho}, 0 0 8px ${tema.corPrincipal}`,
            }}
          >
            {personagem.arcano}
          </div>
        </motion.div>
      )}

            {/* ESTRELAS SAINDO DE TRAS DA CARTA REVELADA */}
      {virada &&
        estrelasFundo.map((e) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [0, e.x * 0.5, e.x],
              y: [0, e.y * 0.5, e.y],
              scale: [0.3, 1.1, 0.5],
              rotate: [0, 90, 180],
            }}
            transition={{ duration: e.duracao, repeat: Infinity, delay: e.atraso, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: `${e.size}px`,
              height: `${e.size}px`,
              marginLeft: `${-e.size / 2}px`,
              marginTop: `${-e.size / 2}px`,
              backgroundColor: e.cor,
              clipPath: 'polygon(50% 0%, 63% 37%, 100% 50%, 63% 63%, 50% 100%, 37% 63%, 0% 50%, 37% 37%)',
              boxShadow: `0 0 18px ${e.cor}`,
              zIndex: 5,
              pointerEvents: 'none',
            }}
          />
        ))}
      
      {/* HALO DE BRILHO LEVE ATRAS DA CARTA FECHADA */}
      {!virada && (
        <motion.div
          animate={{ opacity: [0.35, 0.8, 0.35], scale: [0.99, 1.035, 0.99] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            margin: 'auto',
            width: modoFullscreen ? '360px' : '100%',
            height: modoFullscreen ? '540px' : '100%',
            borderRadius: '22px',
            boxShadow: `0 0 34px 4px ${tema.brilho}, 0 0 80px 10px ${tema.brilho}`,
            zIndex: 5,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* CORPO DA CARTA */}
      <motion.div
        initial={modoFullscreen ? { scale: 0.4, rotateY: 0, rotateZ: -10 } : false}
        animate={{
          scale: 1,
          rotateY: virada ? 180 : 0,
          rotateZ: 0,
        }}
        transition={{
          scale: { duration: 0.6, ease: 'backOut' },
          rotateY: { duration: 0.75, ease: 'easeInOut' },
        }}
        style={{
          position: 'relative',
          width: modoFullscreen ? '360px' : '100%',
          height: modoFullscreen ? '540px' : '100%',
          transformStyle: 'preserve-3d',
          zIndex: 10,
        }}
      >
        {/* VERSO DA CARTA */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: `0 20px 50px rgba(0,0,0,0.95), inset 0 0 35px ${tema.brilho}`,
          }}
        >
          <VersoCartaTarot corBorda={tema.borda} />
        </div>
        

        {/* FRENTE DA CARTA (Com borda forte e filtro cromático para converter o dourado da imagem) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: '18px',
            background: 'linear-gradient(180deg, #180c2e 0%, #07030f 100%)',
            border: `6px solid ${tema.borda}`,
            boxShadow: `0 0 75px ${tema.brilho}, 0 30px 60px rgba(0,0,0,0.98)`,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
            <img
              src={personagem.imagem}
              alt={personagem.nome}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: tema.filtroImagem || 'none', // Converte o tom dourado da imagem original para a cor do tema
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* NOME DO PERSONAGEM INFERIOR */}
      {modoFullscreen && virada && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 16, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            position: 'absolute',
            bottom: '12px',
            textAlign: 'center',
            zIndex: 25,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: '21px',
              fontWeight: '700',
              letterSpacing: '3px',
              color: '#ffffff',
              fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
              textShadow: `0 0 22px ${tema.brilho}, 0 0 10px ${tema.corPrincipal}`,
            }}
          >
            {personagem.nome}
          </div>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: tema.corPrincipal,
              fontFamily: "'Cinzel', serif",
              marginTop: '4px',
              textShadow: `0 0 14px ${tema.brilho}`,
            }}
          >
            {personagem.corte}
          </div>
        </motion.div>
      )}
    </div>
  );
}