import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CartaBoasVindasModal } from '../components/CartaBoasVindasModal';
import { AvisoFaModal } from '../components/AvisoFaModal';
import { useIsMobile } from '../hooks/useMediaQuery';

// Componente que remove o fundo branco da imagem e aplica brilho violeta nas bordas
function SurielTransparente({ src }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = src;

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const brilho = (r + g + b) / 3;
        if (brilho > 235 && Math.abs(r - g) < 15 && Math.abs(g - b) < 15) {
          data[i + 3] = 0;
        } else if (brilho > 195 && Math.abs(r - g) < 20) {
          const alphaFactor = 1 - (brilho - 195) / 40;
          data[i] = Math.min(255, r * 0.75 + 65);
          data[i + 1] = Math.min(255, g * 0.65 + 25);
          data[i + 2] = Math.min(255, b * 0.9 + 115);
          data[i + 3] = Math.max(0, Math.floor(255 * alphaFactor));
        } else {
          data[i] = Math.min(255, r + 14);
          data[i + 2] = Math.min(255, b + 28);
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0) 100%)',
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0) 100%)',
      }}
    />
  );
}

export function WelcomePrythian({ usuario, onNavigate }) {
  const isMobile = useIsMobile();
  const [estrelas, setEstrelas] = useState([]);

  const emailUsuario = usuario?.email;

  // Verifica no localStorage se esta conta já viu a carta anteriormente
  const jaViuCartaAntes = emailUsuario ? localStorage.getItem(`carta_vista_${emailUsuario}`) === 'true' : false;

  const deveMostrarCarta = (usuario?.mostrarCartaBoasVindas || false) && !jaViuCartaAntes;

  const [usuarioAtual, setUsuarioAtual] = useState({
    ...usuario,
    mostrarCartaBoasVindas: deveMostrarCarta
  });

  // Aviso de projeto de fã: aparece uma vez por conta (depois da carta de boas-vindas, se houver).
  // Para mostrar de novo a todos após mudar o texto, troque v1 por v2.
  const chaveAviso = `aviso_fa_visto_v2_${usuario?.email || 'visitante'}`;
  const [mostrarAviso, setMostrarAviso] = useState(false);

  useEffect(() => {
    const geradas = Array.from({ length: 110 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.4 + 0.7,
      duration: Math.random() * 3 + 1.8,
      delay: Math.random() * 3,
      cor: i % 4 === 0 ? '#c4b5fd' : i % 5 === 0 ? '#818cf8' : '#ffffff',
    }));
    setEstrelas(geradas);

    const emailAtual = usuario?.email;
    const jaViu = emailAtual ? localStorage.getItem(`carta_vista_${emailAtual}`) === 'true' : false;
    const deveAbrir = (usuario?.mostrarCartaBoasVindas || false) && !jaViu;

    setUsuarioAtual({
      ...usuario,
      mostrarCartaBoasVindas: deveAbrir
    });

    // Sem carta para mostrar e aviso ainda não visto -> abre o aviso direto
    const chave = `aviso_fa_visto_v2_${emailAtual || 'visitante'}`;
    if (!deveAbrir && localStorage.getItem(chave) !== 'true') {
      setMostrarAviso(true);
    }
  }, [usuario]);

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100%', height: '100dvh', overflow: 'hidden' }}>

      {/* DIV DE FUNDO QUE ABRAÇA TODO O CONTEÚDO E APLICA O BLUR NO PRIMEIRO LOGIN */}
      <div
        className="wp-raiz"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 68% 48%, #210e42 0%, #0b041a 55%, #020106 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#f3e8ff',
          fontFamily: 'serif',
          boxSizing: 'border-box',
          padding: 'clamp(16px, 4vw, 64px)',
          filter: (usuarioAtual?.mostrarCartaBoasVindas || mostrarAviso) ? 'blur(8px)' : 'none',
          transition: 'filter 0.4s ease',
          pointerEvents: (usuarioAtual?.mostrarCartaBoasVindas || mostrarAviso) ? 'none' : 'auto',
          overflowX: 'hidden',
          overflowY: isMobile ? 'auto' : 'hidden',
        }}
      >
        {/* CÉU ESTELAR */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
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
                animation: `cintilarEstrela ${s.duration}s infinite ease-in-out`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>

        {/* LUZ VIOLETA CÓSMICA */}
        <div
          style={{
            position: 'absolute',
            right: '10%',
            top: '14%',
            width: 'min(480px, 80vw)',
            height: 'min(520px, 80vw)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.32) 0%, rgba(99, 102, 241, 0.16) 45%, transparent 72%)',
            filter: 'blur(45px)',
            pointerEvents: 'none',
            zIndex: 1,
            animation: 'pulsarAuraSuriel 5s infinite ease-in-out',
          }}
        />

        <style>{`
          @keyframes cintilarEstrela {
            0%, 100% { transform: scale(0.8); opacity: 0.25; }
            50% { transform: scale(1.6); opacity: 1; }
          }
          @keyframes pulsarAuraSuriel {
            0%, 100% { transform: scale(0.95); opacity: 0.7; }
            50% { transform: scale(1.08); opacity: 1; }
          }

          /* Telas médias e grandes (tablet, notebook, Windows): menos espaço em cima,
             para o menu não ficar "descido" */
          @media (min-width: 768px) {
            .wp-raiz { padding-top: clamp(10px, 1.6vh, 20px) !important; }
          }

          /* Desktop / Windows: menu centralizado exatamente na altura do cabeçalho */
          @media (min-width: 1281px) {
            .wp-nav {
              top: 50% !important;
              transform: translate(-50%, -50%) !important;
            }
          }

          /* Tablet: menu sai do "absolute", ocupa o espaço entre o logo e o Início/Sair */
          @media (min-width: 768px) and (max-width: 1280px) {
            .wp-header {
              flex-direction: row !important;
              justify-content: space-between !important;
              align-items: center !important;
              gap: 20px !important;
            }
            .wp-nav {
              position: static !important;
              left: auto !important;
              top: auto !important;
              transform: none !important;
              flex: 1 1 auto;
              justify-content: center;
              flex-wrap: wrap !important;
              overflow-x: visible !important;
              column-gap: 18px !important;
              row-gap: 8px !important;
              letter-spacing: 1.5px !important;
              font-size: 11px !important;
            }
            .wp-acoes {
              flex: 0 0 auto;
              gap: 18px !important;
            }
          }
        `}</style>

        {/* MENU SUPERIOR */}
        <header
          className="wp-header"
          style={{
            position: 'relative',
            zIndex: 30,
            display: 'flex',
            flexDirection: isMobile ? 'column-reverse' : 'row',
            justifyContent: isMobile ? 'center' : 'flex-end',
            alignItems: 'center',
            gap: 12,
            width: '100%',
            minHeight: '30px',
          }}
        >
          <nav
            className="wp-nav"
            style={{
              position: isMobile ? 'static' : 'absolute',
              left: isMobile ? 'auto' : '50%',
              transform: isMobile ? 'none' : 'translateX(-50%)',
              display: 'flex',
              gap: isMobile ? 18 : 26,
              maxWidth: '100%',
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              fontSize: isMobile ? 11 : 12,
              letterSpacing: isMobile ? 1.5 : 2.5,
              textTransform: 'uppercase',
              color: 'rgba(216, 180, 254, 0.8)',
              fontFamily: "'Cinzel', serif",
              fontWeight: '600',
            }}
          >
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('cortes')}>Cortes</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('personagens')}>Personagens</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('universo')}>Universo</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('cartas')}>Cartas</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('tesouros')}>Tesouros</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('leitura')}>Leitura</span>
            <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('perfil')}>Perfil</span>
          </nav>
          <div className="wp-acoes" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            <span
              onClick={() => onNavigate?.('welcome')}
              style={{ fontSize: '13px', letterSpacing: '2px', color: 'rgba(216, 180, 254, 0.85)', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', fontWeight: '600' }}
            >
              Início
            </span>
          </div>
        </header>

        {/* CONTEÚDO CENTRAL */}
        <main
          style={{
            position: 'relative',
            zIndex: 15,
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: isMobile ? 'flex-start' : 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            width: '100%',
            flex: 1,
            paddingTop: isMobile ? 24 : 0,
            minHeight: isMobile ? '60dvh' : 0,
          }}
        >
          <motion.div initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85 }} style={{ maxWidth: '540px', zIndex: 20 }}>
            <div style={{ fontSize: 'clamp(12px, 1.8vw, 15px)', letterSpacing: '6px', textTransform: 'uppercase', color: '#d8b4fe', marginBottom: '18px', fontWeight: '600', textShadow: '0 0 15px rgba(168, 85, 247, 0.4)' }}>— Bem-vindo —</div>
            <h1 style={{ fontSize: 'clamp(38px, 9vw, 72px)', fontWeight: '700', letterSpacing: 'clamp(4px, 1.4vw, 10px)', margin: '0 0 22px 0', lineHeight: '1.05', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: '0 0 35px rgba(168, 85, 247, 0.6)' }}>PRYTHIAN</h1>
            <p style={{ fontSize: 'clamp(15px, 2.2vw, 18px)', lineHeight: '1.7', color: 'rgba(233, 213, 255, 0.9)', letterSpacing: '0.8px', marginBottom: '36px', maxWidth: '500px', fontFamily: "'Cormorant Garamond', serif" }}>
              Entrou na fenda da Muralha. O Suriel o aguarda nas sombras para revelar a sua Corte, o seu nível de poder Feérico e o seu verdadeiro Parceiro através das cartas ancestrais.
            </p>
            <button onClick={() => onNavigate?.('quiz')} style={{ background: 'rgba(22, 10, 44, 0.75)', backdropFilter: 'blur(10px)', color: '#f3e8ff', border: '1px solid rgba(196, 181, 253, 0.65)', padding: '16px 36px', borderRadius: '6px', fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Cinzel', serif", fontWeight: '600' }}>
              Iniciar Jornada
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              right: isMobile ? '-25%' : '-110px',
              bottom: isMobile ? '-40px' : '-140px',
              width: isMobile ? '85vw' : 'min(800px, 55vw)',
              height: isMobile ? '55dvh' : 'min(840px, 92dvh)',
              opacity: isMobile ? 0.45 : 1,
              zIndex: isMobile ? 5 : 15,
              pointerEvents: 'none',
            }}
          >
            <img src="/assets/suriel.png" alt="Suriel" style={{ width: '110%', height: '110%', objectFit: 'contain', mixBlendMode: 'lighten', filter: 'drop-shadow(-25px 0px 40px rgba(138, 43, 226, 0.65))' }} />
          </motion.div>
        </main>

        {/* RODAPÉ */}
        <footer
          style={{
            position: 'relative',
            zIndex: 20,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            <div style={{ background: 'rgba(18, 8, 38, 0.72)', backdropFilter: 'blur(16px)', border: '1px solid rgba(196, 181, 253, 0.25)', padding: isMobile ? '14px 20px' : '20px 36px', display: 'flex', gap: '48px' }}>
              <div>
                <div style={{ fontSize: '13px', letterSpacing: '2.5px', color: '#c4b5fd', marginBottom: '6px', fontFamily: "'Cinzel', serif", fontWeight: '600' }}>Oráculo de Prythian</div>
                <div style={{ fontSize: '15px', color: 'rgba(221, 214, 254, 0.75)', fontFamily: "'Cormorant Garamond', serif" }}>Laço de Parceiria</div>
              </div>
              <div>
              </div>
            </div>

            <button onClick={() => onNavigate?.('parceria-lobby')} title="Iniciar Teste de Parceria" style={{ width: isMobile ? '80px' : '110px', background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.55), rgba(49, 46, 129, 0.75))', backdropFilter: 'blur(16px)', border: '1px solid rgba(196, 181, 253, 0.35)', borderLeft: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f3e8ff', color: '#1e1b4b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 'bold', boxShadow: '0 0 18px rgba(233, 213, 255, 0.8)' }}>▶</div>
            </button>
          </div>

          <span
            onClick={() => setMostrarAviso(true)}
            style={{ fontSize: '11px', letterSpacing: '2px', color: 'rgba(216, 180, 254, 0.6)', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            
          </span>
        </footer>
      </div>

      {/* CARTA DE BOAS-VINDAS FLUTUANDO POR CIMA */}
      {usuarioAtual?.mostrarCartaBoasVindas && (
        <CartaBoasVindasModal
          nomeUtilizador={usuarioAtual.nome}
          onClose={() => {
            if (usuarioAtual?.email) {
              localStorage.setItem(`carta_vista_${usuarioAtual.email}`, 'true');
            }
            setUsuarioAtual({ ...usuarioAtual, mostrarCartaBoasVindas: false });
            if (localStorage.getItem(chaveAviso) !== 'true') setMostrarAviso(true);
          }}
        />
      )}

      {/* AVISO DE PROJETO DE FÃ (depois da carta de boas-vindas) */}
      {mostrarAviso && !usuarioAtual?.mostrarCartaBoasVindas && (
        <AvisoFaModal
          onClose={() => {
            localStorage.setItem(chaveAviso, 'true');
            setMostrarAviso(false);
          }}
        />
      )}
    </div>
  );
}
