import React, { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { AuthController, PERGUNTAS_SECRETAS } from '../controllers/AuthController';
import { RecuperarAcesso } from '../components/RecuperarAcesso';
import { CartaBoasVindasModal } from '../components/CartaBoasVindasModal';

// Gradientes de rosas, folhas e flores (declarados uma vez só)
function DefsMoldura() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="petVioletaExt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#3b0a7a" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#c4a5fb" />
        </linearGradient>
        <linearGradient id="petVioletaInt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#5b21b6" />
          <stop offset="60%" stopColor="#a074f5" />
          <stop offset="100%" stopColor="#e4d0ff" />
        </linearGradient>
        <linearGradient id="petLilasExt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#a47bea" />
          <stop offset="55%" stopColor="#d4bbff" />
          <stop offset="100%" stopColor="#f8efff" />
        </linearGradient>
        <linearGradient id="petLilasInt" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#c2a2f5" />
          <stop offset="60%" stopColor="#ecdcff" />
          <stop offset="100%" stopColor="#fff4ff" />
        </linearGradient>
        <radialGradient id="haloVioleta">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.75" />
          <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="haloLilas">
          <stop offset="0%" stopColor="#f0e1ff" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#d8b4fe" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#d8b4fe" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="folhaMoldura" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Folha com nervuras (aponta para a direita; use rot para girar)
function Folha({ x, y, rot = 0, len = 24, w = 9 }) {
  const veias = [0.28, 0.5, 0.72];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <path
        d={`M 0,0 C ${len * 0.3},${-w} ${len * 0.75},${-w} ${len},0 C ${len * 0.75},${w} ${len * 0.3},${w} 0,0 Z`}
        fill="url(#folhaMoldura)"
        stroke="#e9d5ff"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="#e9d5ff" strokeOpacity="0.85" strokeWidth="0.8" strokeLinecap="round">
        <path d={`M 0,0 L ${len * 0.92},0`} />
        {veias.map((t) => (
          <path
            key={t}
            d={`M ${len * t},0 L ${len * (t + 0.17)},${-w * 0.6} M ${len * t},0 L ${len * (t + 0.17)},${w * 0.6}`}
          />
        ))}
      </g>
    </g>
  );
}

// Florzinha de 5 pétalas
function Florzinha({ x, y, r = 9, rot = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * 72 * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={Math.sin(a) * r * 0.62}
            cy={-Math.cos(a) * r * 0.62}
            r={r * 0.52}
            fill="rgba(233, 213, 255, 0.4)"
            stroke="#f3e8ff"
            strokeWidth="1"
          />
        );
      })}
      <circle r={r * 0.3} fill="#f5d0fe" stroke="#ffffff" strokeWidth="0.8" />
    </g>
  );
}

// Um canto da moldura: rosa + trepadeira pelo topo + trepadeira pela lateral
function CantoRosas({ tipo = 'violeta', style }) {
  const caule = [
    'M 84,42 C 106,22 132,24 150,31 C 164,37 174,33 174,22',
    'M 52,86 C 30,118 22,148 34,178 C 46,206 28,234 25,262 C 22,288 34,306 44,322',
  ];
  const cachos = [
    'M 122,27 C 114,12 128,4 136,11 C 142,17 134,24 128,19',
    'M 31,192 C 12,186 4,206 16,214 C 25,219 33,210 27,205',
    'M 27,258 C 10,256 6,276 18,282 C 25,285 30,278 25,274',
  ];
  return (
    <svg
      viewBox="0 0 300 360"
      width="300"
      height="360"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        zIndex: 20,
        overflow: 'visible',
        filter: 'drop-shadow(0 0 6px rgba(167, 139, 250, 0.6))',
        ...style,
      }}
    >
      <g fill="none" strokeLinecap="round">
        {[...caule, ...cachos].map((d, i) => (
          <path key={`s${i}`} d={d} stroke="#2e1065" strokeWidth={i < 2 ? 5.5 : 4} />
        ))}
        {[...caule, ...cachos].map((d, i) => (
          <path key={`c${i}`} d={d} stroke="#e9d5ff" strokeWidth={i < 2 ? 2 : 1.5} />
        ))}
      </g>

      <Folha x={100} y={33} rot={-60} len={24} />
      <Folha x={128} y={27} rot={-22} len={20} w={8} />
      <Folha x={142} y={36} rot={60} len={18} w={7} />

      <Folha x={40} y={102} rot={155} len={26} />
      <Folha x={28} y={138} rot={20} len={24} />
      <Folha x={30} y={166} rot={160} len={22} />
      <Folha x={36} y={198} rot={30} len={20} w={8} />
      <Folha x={32} y={228} rot={150} len={20} w={8} />
      <Folha x={26} y={262} rot={25} len={20} w={8} />
      <Folha x={30} y={296} rot={150} len={18} w={7} />

      <Florzinha x={174} y={14} r={9} rot={10} />
      <Florzinha x={46} y={338} r={9} rot={-15} />

      <RosaBrilhante x={58} y={58} s={1.2} rot={-15} tipo={tipo} delay={0} />
    </svg>
  );
}
// Estilo compartilhado dos campos (nome, e-mail e senha): texto grande e legível
const estiloCampo = {
  width: '100%',
  backgroundColor: 'rgba(5, 2, 14, 0.82)',
  border: '1px solid rgba(196, 181, 253, 0.5)',
  borderRadius: '12px',
  padding: '13px 18px',
  color: '#faf5ff',
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.3,
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  outline: 'none',
  boxSizing: 'border-box',
};

const estiloRotulo = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '1.8px',
  color: 'rgba(233, 213, 255, 0.95)',
  marginBottom: '8px',
  fontFamily: "'Cinzel', serif",
};

// Estilo base das mensagens de erro e de boas-vindas: grande e com bom contraste
const estiloAlertaBase = {
  marginBottom: '16px',
  padding: '9px 14px',
  borderRadius: '10px',
  fontSize: '12.5px',
  fontWeight: 600,
  lineHeight: 1.6,
  letterSpacing: '1px',
  textAlign: 'center',
  color: '#fdf4ff',
  fontFamily: "'Cinzel', serif",
  textShadow: '0 0 10px rgba(216, 180, 254, 0.45), 0 1px 2px rgba(0, 0, 0, 0.7)',
};

// Rosa desenhada em SVG: 3 camadas de pétalas + espiral central + halo brilhante.
// tipo: 'violeta' (intensa) ou 'lilas' (pastel brilhante)
function RosaBrilhante({ x, y, s = 1, rot = 0, tipo = 'violeta', delay = 0 }) {
  const violeta = tipo === 'violeta';
  const ext = violeta ? 'url(#petVioletaExt)' : 'url(#petLilasExt)';
  const int = violeta ? 'url(#petVioletaInt)' : 'url(#petLilasInt)';
  const halo = violeta ? 'url(#haloVioleta)' : 'url(#haloLilas)';
  const contorno = violeta ? '#f3e8ff' : '#ffffff';
  const petala = 'M 0,3 C -21,-1 -24,-25 0,-30 C 24,-25 21,-1 0,3 Z';
  const folha = 'M 0,-24 C -9,-34 -5,-44 0,-48 C 5,-44 9,-34 0,-24 Z';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${s})`}>
      <circle r="46" fill={halo} style={{ animation: `pulsarRosa 4.5s ${delay}s infinite ease-in-out` }} />

      {[128, 232].map((ang) => (
        <g key={ang} transform={`rotate(${ang})`}>
          <path d={folha} fill="#2e1065" stroke="#c4b5fd" strokeWidth="0.9" />
          <path d="M 0,-27 L 0,-43" stroke="#a78bfa" strokeWidth="0.7" strokeLinecap="round" />
        </g>
      ))}

      {[0, 1, 2, 3, 4].map((i) => (
        <g key={`e${i}`} transform={`rotate(${i * 72})`}>
          <path d={petala} fill={ext} stroke={contorno} strokeOpacity="0.9" strokeWidth="1" />
          <path d="M -8,-12 C -5,-21 4,-23 9,-19" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
        </g>
      ))}

      {[0, 1, 2, 3, 4].map((i) => (
        <path key={`m${i}`} d={petala} fill={int} stroke={contorno} strokeOpacity="0.85" strokeWidth="0.9"
          transform={`rotate(${i * 72 + 36}) scale(0.74)`} />
      ))}

      {[0, 1, 2, 3].map((i) => (
        <path key={`i${i}`} d={petala} fill={int} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="0.9"
          transform={`rotate(${i * 90 + 18}) scale(0.5)`} />
      ))}

      <circle r="5" fill={contorno} opacity="0.35" />
      <path d="M 0,0 C 0,-2 3,-2 3,1 C 3,5 -3,6 -5,2 C -7,-3 -3,-8 3,-7"
        fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M 0,-7 L 1.6,-1.6 L 7,0 L 1.6,1.6 L 0,7 L -1.6,1.6 L -7,0 L -1.6,-1.6 Z"
        transform="translate(30, -30)" fill="#ffffff"
        style={{ animation: `pulsarRosa 3s ${delay}s infinite ease-in-out` }} />
    </g>
  );
}

export function Login({ onLoginSuccess}) {
  const [isLogin, setIsLogin] = useState(true);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [estrelas, setEstrelas] = useState([]);
  const [mostrarCarta, setMostrarCarta] = useState(false);
  const [perguntaSecreta, setPerguntaSecreta] = useState(PERGUNTAS_SECRETAS[0]);
  const [respostaSecreta, setRespostaSecreta] = useState('');
  const [recuperando, setRecuperando] = useState(false);

  useEffect(() => {
    const estrelasGeradas = Array.from({ length: 130 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 0.8,
      duration: Math.random() * 3 + 1.5,
      delay: Math.random() * 3,
      cor: i % 4 === 0 ? '#fde68a' : i % 3 === 0 ? '#c4b5fd' : '#ffffff',
    }));
    setEstrelas(estrelasGeradas);
  }, []);

  const authController = new AuthController();

  // No cadastro (mais campos) tudo fica mais compacto para caber na tela
  const campoStyle = isLogin ? estiloCampo : { ...estiloCampo, padding: '9px 16px', fontSize: '18px' };
  const rotuloStyle = isLogin ? estiloRotulo : { ...estiloRotulo, fontSize: '12px', marginBottom: '4px' };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setSucesso('');

    try {
      if (isLogin) {
        const usuario = await authController.autenticar({ email, senha });
        
        // Verifica se existe a chave de primeiro login no localStorage
        const primeiroLoginNovo = localStorage.getItem(`primeiro_login_${email}`) === 'true';
        const jaViuCarta = localStorage.getItem(`carta_vista_${email}`) === 'true';

        setSucesso(`Bem-vindo(a) de volta a Velaris, ${usuario.nome}!`);
        
        setTimeout(() => {
          // Se for primeiro login e ainda não viu a carta, ativa-a!
          if (primeiroLoginNovo && !jaViuCarta) {
            localStorage.removeItem(`primeiro_login_${email}`); // Remove para não repetir
            onLoginSuccess?.({ ...usuario, mostrarCartaBoasVindas: true });
          } else {
            onLoginSuccess?.(usuario);
          }
        }, 1000);
      } else {
        // REGISTO DA CONTA NOVA
        await authController.registrar({ nome, email, senha, perguntaSecreta, respostaSecreta });
        
        // GRAVA A CHAVE DE PRIMEIRO LOGIN IMEDIATAMENTE AO CRIAR A CONTA:
        localStorage.setItem(`primeiro_login_${email}`, 'true');
        // Garante que o histórico de carta vista é limpo para esta nova conta
        localStorage.removeItem(`carta_vista_${email}`);

        setSucesso('Guardião(ã), aliança assinada! Volte ao login e atravesse a Muralha.');
        setRespostaSecreta('');
        setIsLogin(true);
      }
    } catch (err) {
      setErro(err.message);
    }
  };
    
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at 50% 48%, #26114a 0%, #100524 52%, #030108 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* AURA DOURADA E VIOLETA CENTRAL DE FUNDO */}
      <div
        style={{
          position: 'absolute',
          width: '740px',
          height: '740px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(139, 92, 246, 0.24) 45%, transparent 72%)',
          filter: 'blur(45px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* MAPA IDÊNTICO DE PRYTHIAN TRANSFORMADO EM OURO BRILHANTE */}
      <div
        style={{
          position: 'absolute',
          width: '660px',
          height: '820px',
          backgroundImage: `url('/assets/mapa-ouro.jpg')`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          // Transforma o fundo branco em transparente e os traços pretos em ouro brilhante
          mixBlendMode: 'screen',
          filter:
            'invert(1) sepia(1) saturate(600%) hue-rotate(8deg) brightness(1.15) contrast(1.4) drop-shadow(0 0 12px rgba(251, 191, 36, 0.7))',
          opacity: 0.45,
          pointerEvents: 'none',
          zIndex: 1,
          animation: 'brilhoMapaOuro 6s infinite ease-in-out',
        }}
      />

      {/* CÉU ESTELAR BRILHANTE EM TEMPO REAL */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 2 }}>
        {estrelas.map((estrela) => (
          <div
            key={estrela.id}
            style={{
              position: 'absolute',
              top: estrela.top,
              left: estrela.left,
              width: `${estrela.size}px`,
              height: `${estrela.size}px`,
              backgroundColor: estrela.cor,
              borderRadius: '50%',
              boxShadow: `0 0 ${estrela.size * 4}px ${estrela.cor}`,
              animation: `cintilarEstrela ${estrela.duration}s infinite ease-in-out`,
              animationDelay: `${estrela.delay}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes cintilarEstrela {
          0%, 100% { transform: scale(0.8) translateY(0px); opacity: 0.25; }
          50% { transform: scale(1.6) translateY(-4px); opacity: 1; }
        }
        @keyframes brilhoMapaOuro {
          0%, 100% { opacity: 0.36; transform: scale(0.99); }
          50% { opacity: 0.56; transform: scale(1.01); }
        }
        @keyframes pulsarAura {
          0%, 100% { box-shadow: 0 0 30px rgba(167, 139, 250, 0.55), inset 0 0 15px rgba(139, 92, 246, 0.5); }
          50% { box-shadow: 0 0 48px rgba(196, 181, 253, 0.85), inset 0 0 22px rgba(167, 139, 250, 0.7); }
        }
        @keyframes balancarEspinhos {
          0%, 100% { transform: rotate(0deg) scale(1); }
          33% { transform: rotate(1.1deg) scale(1.012); }
          66% { transform: rotate(-1.1deg) scale(0.992); }
        }
        @keyframes pulsarRosa {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .campo-prythian::placeholder {
          color: rgba(221, 214, 254, 0.62);
          font-style: italic;
          letter-spacing: 0;
        }
        .campo-prythian {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .campo-prythian:focus {
          border-color: rgba(233, 213, 255, 0.95) !important;
          box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.28), 0 0 20px rgba(167, 139, 250, 0.4);
        }
        @keyframes balancarEspinhosInverso {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(-1.3deg) scale(1.015); }
        }
      `}</style>

      {/* CONTAINER CENTRAL COM AS CAMADAS DE ESPINHOS + CAIXA DE LOGIN */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '460px',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Tilt
          tiltMaxAngleX={4}
          tiltMaxAngleY={4}
          perspective={1100}
          scale={1.01}
          transitionSpeed={1600}
          style={{ width: '100%', position: 'relative' }}
        >
          <DefsMoldura />
          

          {/* CAIXA PRINCIPAL DE LOGIN (zIndex: 12) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{
              position: 'relative',
              zIndex: 12,
              backgroundColor: 'rgba(8, 4, 18, 0.88)',
              backdropFilter: 'blur(18px)',
              border: '1.5px solid rgba(165, 180, 252, 0.4)',
              borderRadius: '28px',
              padding: isLogin ? '52px 36px 36px 36px' : '46px 32px 20px 32px',
              boxShadow: '0 15px 60px rgba(0, 0, 0, 0.85), 0 0 50px rgba(99, 102, 241, 0.3)',
              marginTop: isLogin ? '36px' : '30px',
            }}
          >
            {/* EMBLEMA OFICIAL DA CORTE NOTURNA NO TOPO (zIndex: 30) */}
            <div
              style={{
                position: 'absolute',
                top: '-54px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '104px',
                height: '104px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 50% 30%, #3b1d7a 0%, #13072e 65%, #05020d 100%)',
                border: '2px solid rgba(233, 213, 255, 0.9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'pulsarAura 4s infinite ease-in-out',
                zIndex: 30,
                overflow: 'hidden',
              }}
            >
              <svg viewBox="0 0 120 120" style={{ width: '92%', height: '92%' }}>
                <circle cx="32" cy="35" r="1" fill="#fff" opacity="0.8" />
                <circle cx="88" cy="32" r="1.2" fill="#fff" opacity="0.9" />
                <circle cx="45" cy="22" r="0.8" fill="#e9d5ff" opacity="0.7" />
                <circle cx="76" cy="24" r="0.9" fill="#e9d5ff" opacity="0.7" />

                {/* TRÊS ESTRELAS DE VELARIS */}
                <polygon
                  points="60,22 62,28 68,28 63,32 65,38 60,34 55,38 57,32 52,28 58,28"
                  fill="#ffffff"
                  style={{ filter: 'drop-shadow(0 0 4px #ffffff)' }}
                />
                <polygon
                  points="47,33 48.5,37.5 53,37.5 49.5,40.5 51,45 47,42 43,45 44.5,40.5 41,37.5 45.5,37.5"
                  fill="#ffffff"
                  style={{ filter: 'drop-shadow(0 0 4px #ffffff)' }}
                />
                <polygon
                  points="73,33 74.5,37.5 79,37.5 75.5,40.5 77,45 73,42 69,45 70.5,40.5 67,37.5 71.5,37.5"
                  fill="#ffffff"
                  style={{ filter: 'drop-shadow(0 0 4px #ffffff)' }}
                />

                {/* MONTANHA GEOMÉTRICA (RAMIEL) */}
                <g stroke="#ffffff" strokeWidth="1.3" fill="rgba(139, 92, 246, 0.25)" strokeLinejoin="round">
                  <polygon points="60,50 38,88 60,82" />
                  <polygon points="60,50 82,88 60,82" />
                  <polygon points="60,50 48,74 60,82" fill="rgba(255,255,255,0.12)" />
                  <polygon points="60,50 72,74 60,82" fill="rgba(88,28,135,0.35)" />
                  <polygon points="34,66 14,94 38,88" />
                  <polygon points="34,66 48,74 38,88" />
                  <polygon points="86,66 106,94 82,88" />
                  <polygon points="86,66 72,74 82,88" />
                  <polygon points="38,88 60,82 52,102 26,98" />
                  <polygon points="82,88 60,82 68,102 94,98" />
                  <polygon points="60,82 52,102 68,102" fill="rgba(255,255,255,0.15)" />
                </g>
              </svg>
            </div>

            {/* Cabeçalho */}
            <div style={{ textAlign: 'center', marginTop: isLogin ? '14px' : '6px', marginBottom: isLogin ? '24px' : '14px' }}>
              <h1
                style={{
                  fontSize: isLogin ? '28px' : '24px',
                  fontFamily: "'Cinzel Decorative', 'Cinzel', serif", // <--- A mesma fonte de Prythian
                  color: '#f3e8ff',
                  letterSpacing: '2px',
                  margin: 0,
                  textShadow: '0 0 20px rgba(168, 85, 247, 0.6), 0 0 10px rgba(233, 213, 255, 0.4)',
                }}
              >
                Magic World of Prythian
              </h1>
              <p
                style={{
                  fontSize: '11px',
                  color: 'rgba(216, 180, 254, 0.75)',
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  marginTop: '6px',
                  fontFamily: "'Cinzel', serif", // <--- Opcional: fonte de alta fantasia também no subtítulo

                }}
              >
                {isLogin ? 'Velaris está ao seu aguardo nas estrelas' : 'Inscreve o seu espírito na noite'}
              </p>
            </div>

            {/* Alertas */}
            {erro && (
              <div
                role="alert"
                style={{
                  ...estiloAlertaBase,
                  backgroundColor: 'rgba(127, 29, 29, 0.95)',
                  border: '1.5px solid rgba(252, 165, 165, 0.85)',
                }}
              >
                ⚠ {erro}
              </div>
            )}
            {sucesso && (
              <div
                role="status"
                style={{
                  ...estiloAlertaBase,
                  backgroundColor: 'rgba(76, 29, 149, 0.95)',
                  border: '1.5px solid rgba(216, 180, 254, 0.85)',
                }}
              >
                ✦ {sucesso}
              </div>
            )}

            {/* Formulário */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: isLogin ? '16px' : '10px' }}>
              {!isLogin && (
                <div>
                  <label style={rotuloStyle}>
                    Nome
                  </label>
                  <input
                  type="text"
                  className="campo-prythian"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Feyre Archeron"
                  style={campoStyle}
                />
                </div>
              )}

              <div>
                <label style={rotuloStyle}>
                  E-mail Mágico
                </label>
                <input
                  type="email"
                  className="campo-prythian"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@velaris.night"
                  style={campoStyle}
                />
              </div>

              <div>
                <label style={rotuloStyle}>
                  
                  Senha
                </label>
                <input
                  type="password"
                  className="campo-prythian"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    ...campoStyle,
                    fontFamily: "'Segoe UI', system-ui, sans-serif",
                    fontSize: '20px',
                    letterSpacing: '4px',
                  }}
                />
              </div>

              {!isLogin && (
                <>
                  <div>
                    <label style={rotuloStyle}>Pergunta secreta</label>
                    <select
                      className="campo-prythian"
                      value={perguntaSecreta}
                      onChange={(e) => setPerguntaSecreta(e.target.value)}
                      style={{ ...campoStyle, fontSize: isLogin ? '17px' : '15px' }}
                    >
                      {PERGUNTAS_SECRETAS.map((p) => (
                        <option key={p} value={p} style={{ backgroundColor: '#13072e', color: '#faf5ff' }}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={rotuloStyle}>Resposta secreta</label>
                    <input
                      type="text"
                      className="campo-prythian"
                      value={respostaSecreta}
                      onChange={(e) => setRespostaSecreta(e.target.value)}
                      placeholder="Só você deve saber"
                      style={campoStyle}
                    />
                    <p style={{ margin: '6px 0 0', fontSize: '13px', lineHeight: 1.4, color: 'rgba(233, 213, 255, 0.9)', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
                      Guarde bem: ela recupera o seu e-mail ou a sua senha.
                    </p>
                  </div>
                </>
              )}

              <button
                type="submit"
                style={{
                  width: '100%',
                  marginTop: '8px',
                  background: 'linear-gradient(135deg, #6b21a8 0%, #3730a3 50%, #581c87 100%)',
                  color: '#ffffff',
                  fontFamily: "'Cinzel', serif", // <--- Fonte de alta fantasia imperial no botão
                  letterSpacing: '1.5px',
                  padding: isLogin ? '14px' : '11px',
                  borderRadius: '12px',
                  border: '1px solid rgba(233, 213, 255, 0.55)',
                  cursor: 'pointer',
                  boxShadow: '0 0 25px rgba(139, 92, 246, 0.5)',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              >
                {isLogin ? 'Atravessar a Muralha ' : 'Assinar Aliança '}
              </button>
            </form>

            {isLogin && (
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => setRecuperando(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#e9d5ff',
                    cursor: 'pointer',
                    fontSize: '15px',
                    textDecoration: 'underline',
                    fontFamily: "'Segoe UI', system-ui, sans-serif",
                  }}
                >
                  Esqueci meu e-mail ou minha senha
                </button>
              </div>
            )}

            {/* Alternar modo */}
            <div style={{ textAlign: 'center', marginTop: isLogin ? '22px' : '12px' }}>
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErro('');
                  setSucesso('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(216, 180, 254, 0.85)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  textDecoration: 'underline',
                }}
              >
                {isLogin ? 'Não possui conta? Crie sua ficha aqui. Prythian o aguarda' : 'Já possui conta? Faz login'}
              </button>
            </div>
            {/* MOLDURA DE ROSAS E TREPADEIRAS NOS CANTOS */}
            <CantoRosas tipo="violeta" style={{ top: '-44px', left: '-44px' }} />
            <CantoRosas tipo="lilas" style={{ bottom: '-44px', right: '-44px', transform: 'rotate(180deg)' }} />
          </motion.div>
        </Tilt>
      </div>
     
      {/* RECUPERAÇÃO DE E-MAIL E SENHA */}
      {recuperando && (
        <RecuperarAcesso
          authController={authController}
          emailInicial={email}
          onClose={() => setRecuperando(false)}
          onSenhaRedefinida={(emailConta) => {
            setEmail(emailConta);
            setSenha('');
            setErro('');
            setSucesso('Senha redefinida! Entre com a sua nova palavra-passe.');
            setRecuperando(false);
          }}
          onEmailEncontrado={(emailConta) => {
            setEmail(emailConta);
            setErro('');
            setSucesso('E-mail encontrado! Agora digite a sua senha.');
            setRecuperando(false);
          }}
        />
      )}

      {/* MODAL DA CARTA DE BOAS-VINDAS (AGORA DENTRO DA DIV PRINCIPAL) */}
      {mostrarCarta && (
        <CartaBoasVindasModal 
          nomeUtilizador={nome} 
          onClose={() => {
            setMostrarCarta(false);
           onLoginSuccess?.({ nome, email });
          }} 
        />
      )}
    </div>
  );
}
