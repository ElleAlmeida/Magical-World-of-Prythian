import React, { useState, useEffect } from 'react';
import { WelcomePrythian } from './pages/WelcomePrythian';
import { Login } from './pages/Login';
import { UniversoCortes } from './pages/UniversoCortes';
import { PersonagensPrythian } from './pages/PersonagensPrythian';
import { Universo } from './pages/UniversoPrythian';
import { QuizPrythian } from './pages/QuizPrythian';
import { QuizPerguntas } from './pages/PerguntasPrythian';
import { TelaParceriaLobby } from './pages/TelaParceriaLobby';
import { QuizParceriaPrythian } from './pages/TelaPerceriaQuiz';
import { CartasGaleria } from './pages/CartasGaleria';
import { PerfilUsuario } from './pages/PerfilUsuario';
import { motion, AnimatePresence } from 'framer-motion';
import { TesourosNefastos } from './pages/TesourosNefastos';
import { LeituraTarot } from './pages/LeituraTarot';

const obterChave = (u) => u?.email || u?.nome || u?.username || null;


export function App() {
  const [paginaAtual, setPaginaAtual] = useState('login');
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  console.log("Estado atual da página:", paginaAtual);

  const [aviso, setAviso] = useState(null);
  const lerDado = (chave, campo) => {
  try {
    const d = JSON.parse(localStorage.getItem(chave) || '{}');
    return d[campo] || d.nome || '';
  } catch {
    return '';
  }
};
  
  useEffect(() => {
    if (usuarioLogado) {
    localStorage.setItem('usuarioPrythian', JSON.stringify({
      nome: usuarioLogado.nome,
      email: usuarioLogado.email,
      username: usuarioLogado.username,
    }));
  }
}, [usuarioLogado]); // <--- Guarda o utilizador logado aqui
  
 const handleNavigate = (destino) => {
    const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
    const emailChave =
     usuarioLogado?.email || usuarioLogado?.nome || usuarioLogado?.username ||
     usuarioSalvo?.email || usuarioSalvo?.nome || usuarioSalvo?.username ||
     'padrao';

     if (destino === 'quiz' || destino === 'quizzes' || destino === 'quiz-perguntas') {
      if (localStorage.getItem(`corte_${emailChave}`)) {
        const nome = lerDado(`corte_${emailChave}`, 'corte');
        setAviso({ tipo: 'corte', nome: nome.startsWith('Corte') ? nome : `Corte ${nome}` });
        return;
      }
    }

    // BLOQUEIO TOTAL: Tentativa de ir para o Teste de Parceria
    if (destino === 'parceria-lobby' || destino === 'parceria-quiz') {
      if (localStorage.getItem(`parceria_${emailChave}`)) {
        setAviso({ tipo: 'parceria', nome: lerDado(`parceria_${emailChave}`, 'parceiro') });
        return;
      }
    }
    setPaginaAtual(destino);
  };
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {paginaAtual === 'welcome' && (
        <WelcomePrythian usuario={usuarioLogado} onNavigate={handleNavigate} />
      )}

      {paginaAtual === 'login' && (
        <Login onLoginSuccess={(usuario) => {
          console.log("Logado:", usuario);
          setUsuarioLogado(usuario);
          setPaginaAtual('welcome');
        }} />
      )}

      {(paginaAtual === 'cortes' || paginaAtual === 'universo-cortes') && (
        <UniversoCortes onNavigate={handleNavigate} onClose={() => setPaginaAtual('welcome')} />
      )}

      {paginaAtual === 'personagens' && (
        <PersonagensPrythian onNavigate={handleNavigate} />
      )}
      {paginaAtual === 'tesouros' && (
        <TesourosNefastos onNavigate={handleNavigate} />
        )}
      {paginaAtual === 'universo' && (
        <Universo onNavigate={handleNavigate} />
      )}

      {(paginaAtual === 'quiz' || paginaAtual === 'quizzes') && (
        <QuizPrythian onNavigate={handleNavigate} />
      )}

      {paginaAtual === 'quiz-perguntas' && (
        <QuizPerguntas onNavigate={handleNavigate} />
      )}

      {paginaAtual === 'parceria-lobby' && (
        <TelaParceriaLobby onNavigate={handleNavigate} />
      )}
      
      {paginaAtual === 'parceria-quiz' && (
        <QuizParceriaPrythian onNavigate={handleNavigate} />
      )}
      
      {paginaAtual === 'cartas' && (
        <CartasGaleria onNavigate={handleNavigate} />
      )}
      {paginaAtual === 'leitura' && (
        <LeituraTarot onNavigate={handleNavigate} />
      )}
      
      {paginaAtual === 'perfil' && (
        <PerfilUsuario usuario={usuarioLogado} onNavigate={handleNavigate} />
      )}

      {/* FALLBACK DE SEGURANÇA: Se a página atual não corresponder a nenhuma acima, redireciona ou avisa */}
      {![
        'welcome', 'login', 'cortes', 'universo-cortes', 'personagens', 'universo',
        'quiz', 'quizzes', 'quiz-perguntas', 'parceria-lobby', 'parceria-quiz', 'cartas', 'perfil', 'leitura'
      ].includes(paginaAtual) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#c084fc', fontFamily: "'Cinzel', serif" }}>
          <div style={{ textAlign: 'center' }}>
            <h2>✦ Caminho não encontrado nas brumas ✦</h2>
            <button onClick={() => setPaginaAtual('welcome')} style={{ marginTop: '15px', padding: '10px 20px', background: '#a855f7', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
              Retornar ao Início
            </button>
          </div>
        </div>
      )}
    
        <AnimatePresence>
  {aviso && (
    <motion.div
      key="aviso"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setAviso(null)}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(3, 1, 10, 0.78)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '520px', width: '100%', textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(24, 10, 50, 0.97) 0%, rgba(8, 3, 20, 0.99) 100%)',
          border: '2px solid rgba(192, 132, 252, 0.6)', borderRadius: '20px', padding: '40px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(168, 85, 247, 0.45)',
          color: '#f3e8ff',
        }}
      >
        <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#c084fc', fontFamily: "'Cinzel', serif", marginBottom: '10px' }}>
          {aviso.tipo === 'corte' ? '✦ VEREDICTO JÁ SELADO ✦' : '✦ VÍNCULO JÁ SELADO ✦'}
        </div>
        <h2 style={{ fontSize: '26px', color: '#ffffff', fontFamily: "'Cinzel', serif", margin: '0 0 16px 0' }}>
          {aviso.tipo === 'corte' ? 'O Caldeirão já falou' : 'As estrelas já escolheram'}
        </h2>
        <p style={{ fontSize: '18px', lineHeight: '1.6', color: 'rgba(233, 213, 255, 0.92)', fontFamily: "'Cormorant Garamond', serif", margin: '0 0 30px 0' }}>
          {aviso.tipo === 'corte' ? (
            <>A sua alma já foi reivindicada pela <strong style={{ color: '#c084fc' }}>{aviso.nome}</strong>. O veredito é irrevogável e não pode mais refazer o Teste das Cortes.</>
          ) : (
            <>O seu laço com <strong style={{ color: '#c084fc' }}>{aviso.nome}</strong> já foi gravado nas correntes do destino. Não pode mais refazer o Teste de Parceria.</>
          )}
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <button
            onClick={() => { setAviso(null); setPaginaAtual('perfil'); }}
            style={{
              background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)', color: '#ffffff', border: 'none',
              padding: '12px 28px', borderRadius: '8px', fontSize: '11px', letterSpacing: '2.5px',
              textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Cinzel', serif", fontWeight: '700',
              boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)',
            }}
          >
            Ver no Perfil ✦
          </button>
          <button
            onClick={() => setAviso(null)}
            style={{
              background: 'rgba(28, 12, 56, 0.85)', border: '1px solid rgba(192, 132, 252, 0.5)', color: '#e9d5ff',
              padding: '12px 24px', borderRadius: '8px', fontSize: '11px', letterSpacing: '2.5px',
              textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'Cinzel', serif", fontWeight: '600',
            }}
          >
            Fechar
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}

export default App;