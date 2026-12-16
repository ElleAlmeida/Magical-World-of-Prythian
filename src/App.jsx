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
import { AuthController } from './controllers/AuthController';

const authController = new AuthController();

const obterChave = (u) => u?.email || u?.nome || u?.username || null;

// Páginas que exigem login (Teste das Cortes e Teste de Parceria)
const ROTAS_PROTEGIDAS = [
  'quiz', 'quizzes', 'quiz-perguntas',
  'parceria-lobby', 'parceria-quiz',
];

const ROTAS_CORTE = ['quiz', 'quizzes', 'quiz-perguntas'];
const ROTAS_PARCERIA = ['parceria-lobby', 'parceria-quiz'];

export function App() {
  // O site começa na tela de boas-vindas
  const [paginaAtual, setPaginaAtual] = useState('welcome');

  // Recupera o usuário salvo (quem já logou antes não precisa logar de novo)
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem('usuarioPrythian') || 'null');
      return obterChave(salvo) ? salvo : null;
    } catch {
      return null;
    }
  });

  // Guarda para onde a pessoa queria ir antes de ser mandada ao login
  const [destinoPendente, setDestinoPendente] = useState(null);
  const [aviso, setAviso] = useState(null);

  const lerDado = (chave, campo) => {
    try {
      const d = JSON.parse(localStorage.getItem(chave) || '{}');
      return d[campo] || d.nome || '';
    } catch {
      return '';
    }
  };

  // Guarda o utilizador logado
  useEffect(() => {
    if (usuarioLogado) {
      localStorage.setItem('usuarioPrythian', JSON.stringify({
        nome: usuarioLogado.nome,
        email: usuarioLogado.email,
        username: usuarioLogado.username,
      }));
    }
  }, [usuarioLogado]);

  // "usuario" é passado como parâmetro para funcionar logo após o login,
  // quando o estado ainda não atualizou
  const handleNavigate = (destino, usuario = usuarioLogado) => {
    // Sair: limpa a sessão e volta para o Welcome
    // Sair: encerra a sessão no Supabase, limpa o estado e volta para o Welcome
    if (destino === 'sair') {
      authController.sair().catch((err) => console.error('Erro ao sair:', err));
      localStorage.removeItem('usuarioPrythian');
      setUsuarioLogado(null);
      setDestinoPendente(null);
      setPaginaAtual('welcome');
      return;
    }

    // Entrar: abre o login sem destino pendente
    if (destino === 'entrar' || destino === 'login') {
      setDestinoPendente(null);
      setPaginaAtual('login');
      return;
    }
    const chaveUsuario = obterChave(usuario);
    const precisaLogin =
    ROTAS_PROTEGIDAS.includes(destino) ||
    ROTAS_CORTE.includes(destino) ||
    ROTAS_PARCERIA.includes(destino);

    // Precisa de login e não está logado → vai para o login e lembra o destino
    if (precisaLogin && !chaveUsuario) {
    setDestinoPendente(destino);
    setPaginaAtual('login');
    return;
  }
  // BLOQUEIO: Teste das Cortes já feito (permanece ativo para contas logadas)
  if (ROTAS_CORTE.includes(destino) && chaveUsuario) {
    if (localStorage.getItem(`corte_${chaveUsuario}`)) {
      const nome = lerDado(`corte_${chaveUsuario}`, 'corte');
      setAviso({ tipo: 'corte', nome: nome.startsWith('Corte') ? nome : `Corte ${nome}` });
      setPaginaAtual('welcome');
      return;
    }
  }

  // BLOQUEIO: Teste de Parceria já feito (permanece ativo para contas logadas)
  if (ROTAS_PARCERIA.includes(destino) && chaveUsuario) {
    if (localStorage.getItem(`parceria_${chaveUsuario}`)) {
      setAviso({ tipo: 'parceria', nome: lerDado(`parceria_${chaveUsuario}`, 'parceiro') });
      setPaginaAtual('welcome');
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
        <>
          <Login
            onLoginSuccess={(usuario) => {
              setUsuarioLogado(usuario);
              // Primeiro login: passa pelo Welcome para a carta aparecer
              const destino = usuario?.mostrarCartaBoasVindas
                ? 'welcome'
                : (destinoPendente || 'welcome');
              setDestinoPendente(null);
              handleNavigate(destino, usuario); // vai direto para o teste desejado
            }}
          />

          <button
            onClick={() => { setDestinoPendente(null); setPaginaAtual('welcome'); }}
            style={{
              position: 'fixed', top: '20px', left: '20px', zIndex: 50,
              background: 'rgba(28, 12, 56, 0.85)', border: '1px solid rgba(192, 132, 252, 0.5)',
              color: '#e9d5ff', padding: '10px 18px', borderRadius: '8px', fontSize: '11px',
              letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer',
              fontFamily: "'Cinzel', serif",
            }}
          >
            ← Voltar
          </button>
        </>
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

      {/* FALLBACK DE SEGURANÇA: se a página atual não corresponder a nenhuma acima */}
      {![
        'welcome', 'login', 'cortes', 'universo-cortes', 'personagens', 'universo',
        'quiz', 'quizzes', 'quiz-perguntas', 'parceria-lobby', 'parceria-quiz',
        'cartas', 'perfil', 'leitura', 'tesouros',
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
