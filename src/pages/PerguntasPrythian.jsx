import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import fundoRevelacao from '/assets/FundoparaRevelaçãodaCorte.jpg';
import fundoQuiz from '/assets/FundoQuiz.jpg';
import fundoCertificado from '/assets/CertificadoempergaminhoPrythian.png';

const perguntasPrythian = [
  {
    id: 1,
    pergunta: 'Qual dessas qualidades você considera ser o seu ponto forte em um momento de crise?',
    opcoes: [
      { letra: 'A', texto: 'A empatia protetora e o cuidado incondicional por quem amo.', corte: 'Primaveril' },
      { letra: 'B', texto: 'A resiliência estratégica, lealdade profunda e visão nas sombras.', corte: 'Noturna' },
      { letra: 'C', texto: 'A ousadia, a alegria contagiante e a paixão por viver intensamente.', corte: 'Estival' },
      { letra: 'D', texto: 'A diplomacia astuta e a habilidade de negociar sob pressão.', corte: 'Outonal' },
    ],
  },
  {
    id: 2,
    pergunta: 'Qual desses traços mais te irrita nos outros?',
    opcoes: [
      { letra: 'A', texto: 'A resistência fria, independência feroz e suporte a tempestades.', corte: 'Invernal' },
      { letra: 'B', texto: 'A ignorância, o obscurantismo e a rejeição à ciência e cura.', corte: 'Crepuscular' },
      { letra: 'C', texto: 'A recusa em aprender e evoluir o intelecto e a verdade.', corte: 'Diurna' },
      { letra: 'D', texto: 'A ingenuidade excessiva e a falta de cautela com os perigos.', corte: 'Pesadelos' },
    ],
  },
   {
    id: 3,
    pergunta: 'Qual é o seu maior ponto forte perante um desafio?',
    opcoes: [
      { letra: 'A', texto: 'Adaptabilidade rápida e regeneração após quedas.', corte: 'Primaveril' },
      { letra: 'B', texto: 'Mente analítica brilhante, erudição e busca pela verdade.', corte: 'Crepuscular' },
      { letra: 'C', texto: 'Visão estratégica de longo prazo e proteção da família.', corte: 'Noturna' },
      { letra: 'D', texto: 'Compostura glacial sob pressão extrema e foco absoluto.', corte: 'Invernal' },
    ],
  },
   {
    id: 4,
    pergunta: 'Diante de um segredo doloroso ou de uma verdade difícil sobre alguém querido, o que você faz?',
    opcoes: [
      { letra: 'A', texto: 'Enfrento a situação de cabeça erguida com energia inesgotável.', corte: 'Estival' },
      { letra: 'B', texto: 'Avalio se posso usar a informação para proteger meus interesses.', corte: 'Outonal' },
      { letra: 'C', texto: 'Investigo os fatos com cautela até entender todo o contexto.', corte: 'Diurna' },
      { letra: 'D', texto: 'Descubro o segredo primeiro para usá-lo como barganha estratégica.', corte: 'Pesadelos' },
    ],
  },
   {
    id: 5,
    pergunta: 'Qual dessas formas de combate ou energia melhor representa o seu espírito?',
    opcoes: [
      { letra: 'A', texto: 'Adagas leves, agilidade, cura e defesa da natureza.', corte: 'Primaveril' },
      { letra: 'B', texto: 'Magia mental implacável, furtividade e armas illyrianas.', corte: 'Noturna' },
      { letra: 'C', texto: 'Brilhantismo intelectual, charme incomparável e domínio da luz.', corte: 'Diurna' },
      { letra: 'D', texto: 'Feitiços de cura profunda e a busca pela aurora.', corte: 'Crepuscular' },
    ],
  },
   {
    id: 6,
    pergunta: 'Qual elemento da natureza ou conceito você sente que reflete melhor a sua essência interior?',
    opcoes: [
      { letra: 'A', texto: 'O calor radiante do sol de verão e as marés revoltas do oceano.', corte: 'Estival' },
      { letra: 'B', texto: 'A sobrevivência implacável nas sombras e os abismos profundos.', corte: 'Pesadelos' },
      { letra: 'C', texto: 'A neve intocada, o gelo eterno e a força silenciosa das montanhas.', corte: 'Invernal' },
      { letra: 'D', texto: 'O vento seco de outono que carrega mudanças e chamas ancestrais.', corte: 'Outonal' },
    ],
  },
   {
    id: 7,
    pergunta: 'Como você define a verdadeira lealdade?',
    opcoes: [
      { letra: 'A', texto: 'Estar presente para proteger o território e os inocentes.', corte: 'Primaveril' },
      { letra: 'B', texto: 'Curando feridos e mantendo a ética e o saber acima de tudo.', corte: 'Crepuscular' },
      { letra: 'C', texto: 'Estar ao lado dos aliados, partilhando festas e guerras.', corte: 'Estival' },
      { letra: 'D', texto: 'Cumprir o dever com honra férrea e disciplina exemplar.', corte: 'Invernal' },
    ],
  },
   {
    id: 8,
    pergunta: 'Como você encara o conhecimento e o poder em Prythian?',
    opcoes: [
      { letra: 'A', texto: 'O verdadeiro poder protege os inocentes sem precisar de exibição.', corte: 'Noturna' },
      { letra: 'B', texto: 'O saber milenar são os pilares que impedem o mundo de ruir.', corte: 'Diurna' },
      { letra: 'C', texto: 'O poder ganha-se na coragem e na força da lâmina na linha de frente.', corte: 'Outonal' },
      { letra: 'D', texto: 'O poder pertence a quem tem estômago para conquistá-lo pelo medo.', corte: 'Pesadelos' },
    ],
  },
   {
    id: 9,
    pergunta: 'Em uma noite de celebração com amigos de verdade, qual é o seu papel no grupo?',
    opcoes: [
      { letra: 'A', texto: 'A pessoa que acolhe a todos, garantindo harmonia e que ninguém fique de fora.', corte: 'Primaveril' },
      { letra: 'B', texto: 'A pessoa leal que observa tudo e daria a vida por qualquer um na mesa.', corte: 'Noturna' },
      { letra: 'C', texto: 'A alma da festa, que puxa as melhores conversas, danças e diversão.', corte: 'Estival' },
      { letra: 'D', texto: 'A pessoa intimidadora que observa friamente a dinâmica social.', corte: 'Pesadelos' },
    ],
  },
   {
    id: 10,
    pergunta: 'O que é a verdadeira liberdade para você?',
    opcoes: [
      { letra: 'A', texto: 'Ter acesso irrestrito ao conhecimento e pensar por conta própria.', corte: 'Diurna' },
      { letra: 'B', texto: 'Habitar o espaço entre mundos, livre de rótulos rígidos e com foco na cura.', corte: 'Crepuscular' },
      { letra: 'C', texto: 'Não depender de ninguém, vivendo de forma autossuficiente na montanha.', corte: 'Invernal' },
      { letra: 'D', texto: 'Ter autonomia financeira e recursos para influenciar a própria vida.', corte: 'Outonal' },
    ],
  },
];

const detalhesCortes = {
  Primaveril: {
    titulo: 'CORTE PRIMAVERIL',
    bloco1: 'A sua alma ressoa com a exuberância dos campos verdejantes, o desabrochar das rosas e a proteção implacável daqueles que ama.',
    bloco2: 'Através das suas respostas, percebe-se que valoriza a harmonia, a renovação e a beleza natural do mundo. Para você, a verdadeira força reside na capacidade de fazer a vida florescer mesmo após os invernos mais rigorosos.',
    bloco3: 'Como um verdadeiro guardião(ã) da Primavera, o seu espírito encontra paz na serenidade dos prados e na defesa tradicional dos inocentes.'
  },
  Noturna: {
    titulo: 'CORTE NOTURNA',
    bloco1: 'A sua alma pertence à grandiosidade da noite profunda e à luz cintilante das estrelas de Velaris - A Cidade de Luz Estelar.',
    bloco2: 'As suas escolhas demonstram uma mente estratégica, lealdade profunda à família e uma força inabalável protegida por camadas de mistério.',
    bloco3: 'Guarda os segredos mais profundos e move-se nas sombras para garantir a liberdade de quem ama.'
  },
  Outonal: {
    titulo: 'CORTE OUTONAL',
    bloco1: 'O fogo e a paixão guiam os seus passos nas chamas ancestrais da Corte Outonal.',
    bloco2: 'A sua coragem na linha da frente, a energia inesgotável e a força da lâmina definem o seu espírito indomável.',
    bloco3: 'Enfrenta qualquer desafio com a intensidade de quem recusa aceitar a derrota.'
  },
  Estival: {
    titulo: 'CORTE ESTIVAL',
    bloco1: 'O calor do sol radiante e as marés cristalinas refletem a sua alegria contagiante e sede de justiça.',
    bloco2: 'O seu espírito generoso une as comunidades através da harmonia, de celebrações vibrantes e da proteção do litoral.',
    bloco3: 'Busca sempre a diplomacia e o bem-estar coletivo, iluminando a vida de quem o rodeia.'
  },
  Invernal: {
    titulo: 'CORTE INVERNAL',
    bloco1: 'A serenidade glacial, a neve cintilante e a resiliência silenciosa moldam a sua força interior inabalável.',
    bloco2: 'Mantém sempre a compostura fria e o foco absoluto perante qualquer tempestade ou pressão extrema.',
    bloco3: 'Um protetor silencioso que guarda o reino com honra férrea e disciplina exemplar.'
  },
  Crepuscular: {
    titulo: 'CORTE CREPUSCULAR',
    bloco1: 'A busca pela aurora, pela cura profunda e pelo conhecimento ilumina o seu caminho em Prythian.',
    bloco2: 'A sua mente analítica e o desejo de proteger através da medicina e da verdade são a sua maior arma.',
    bloco3: 'Acredita firmemente que a erudição e a ética salvam gerações inteiras da escuridão.'
  },
  Diurna: {
    titulo: 'CORTE DIURNA',
    bloco1: 'O sol resplandecente, o brilho intelectual e o amor pelo conhecimento milenar habitam o seu ser.',
    bloco2: 'O seu charme incomparável, o intelecto afiado e o domínio da luz revelam uma mente brilhante.',
    bloco3: 'Guardião dos maiores segredos e das bibliotecas mais sagradas de todo o continente.'
  },
  Pesadelos: {
    titulo: 'CORTE DOS PESADELOS',
    bloco1: 'A astúcia nas sombras, a cautela e a sobrevivência implacável definem o seu poder subterrâneo.',
    bloco2: 'Não teme a escuridão nem a intriga política, sabendo exatamente como ler as fraquezas alheias.',
    bloco3: 'Uma força formidável que domina o jogo político e impõe respeito absoluto nas profundezas.'
  },
};

function gerarCertificadoNovaAba(nomeUsuario, nomeCorte) {
  const urlPergaminho = new URL('/assets/CertificadoempergaminhoPrythian.png', import.meta.url).href;

  const htmlCertificado = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Certificado de Veredicto - ${nomeCorte}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;1,400&display=swap" rel="stylesheet">
      <style>
        * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        body { margin: 0; padding: 30px 15px; min-height: 100vh; background-color: #030107; background-image: radial-gradient(circle at 50% 50%, #1a0b36 0%, #060212 70%, #020105 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Cormorant Garamond', serif; overflow-x: hidden; position: relative; }
        body::before { content: ''; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 680px; height: 920px; background: radial-gradient(ellipse at center, rgba(192, 132, 252, 0.65) 0%, rgba(139, 92, 246, 0.35) 45%, transparent 75%); filter: blur(55px); z-index: 1; pointer-events: none; }
        .estrela { position: fixed; background: #ffffff; border-radius: 50%; box-shadow: 0 0 12px #d8b4fe, 0 0 6px #fff; animation: piscar 2s infinite ease-in-out; z-index: 1; pointer-events: none; }
        @keyframes piscar { 0%, 100% { opacity: 0.2; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1.4); } }
        .certificado-container { position: relative; z-index: 10; width: 620px; height: 900px; background: url('${urlPergaminho}') center/contain no-repeat; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 155px 115px 135px 115px; }
        .conteudo-pergaminho { width: 100%; max-width: 390px; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; margin: 0 auto; }
        .cabecalho-certificado { width: 100%; margin-top: 10px; }
        h1 { font-family: 'Cinzel Decorative', serif; font-size: 23px; line-height: 1.25; color: #2e1065; margin: 0 0 8px 0; letter-spacing: 1.5px; text-shadow: 0 1px 2px rgba(255,255,255,0.5); }
        .subtitulo { font-family: 'Cinzel', serif; font-size: 10px; color: #581c87; letter-spacing: 2.5px; text-transform: uppercase; font-weight: 700; }
        .corpo-certificado { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .texto-corpo { font-size: 17px; line-height: 1.55; color: #1f1035; margin: 0; }
        .nome-usuario { font-family: 'Cinzel', serif; font-size: 21px; line-height: 1.3; font-weight: 700; color: #4c1d95; margin: 6px 0; letter-spacing: 1.2px; border-bottom: 2px solid #a855f7; padding-bottom: 5px; word-wrap: break-word; max-width: 100%; }
        .corte-vencedora { font-family: 'Cinzel Decorative', serif; font-size: 22px; color: #6b21a8; margin-top: 8px; letter-spacing: 2.5px; text-shadow: 0 0 10px rgba(168, 85, 247, 0.35); }
        .rodape-selo { font-family: 'Cinzel', serif; font-size: 10px; letter-spacing: 2.5px; color: #581c87; opacity: 0.9; margin-bottom: 12px; }
        .btn-download { position: relative; z-index: 20; margin-top: 20px; background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%); color: #ffffff; border: none; padding: 14px 36px; border-radius: 10px; font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; cursor: pointer; box-shadow: 0 0 25px rgba(168, 85, 247, 0.8); }
        @page { size: A4 portrait; margin: 0; }
      </style>
    </head>
    <body>
      <div class="certificado-container">
        <div class="conteudo-pergaminho">
          <div class="cabecalho-certificado">
            <h1>DECRETO DO CALDEIRÃO</h1>
            <div class="subtitulo">✦ Aliança Eterna com Prythian ✦</div>
          </div>
          <div class="corpo-certificado">
            <p class="texto-corpo">Certificamos perante as Sete Cortes que a alma de</p>
            <div class="nome-usuario">${nomeUsuario}</div>
            <p class="texto-corpo">foi rigorosamente testada pelas forças místicas e reivindicada pelas estrelas para reinar na gloriosa:</p>
            <div class="corte-vencedora">${nomeCorte}</div>
          </div>
          <div class="rodape-selo">• SELADO SOB A LUZ DE VELARIS •</div>
        </div>
      </div>
      <button class="btn-download" onclick="window.print()"> Descarregar Certificado (PDF / Imagem)</button>
    </body>
    </html>
  `;

  const blob = new Blob([htmlCertificado], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
}
export function QuizPerguntas({ onNavigate }) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState([]);
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);
  const [resultadoFinal, setResultadoFinal] = useState(null);
  const [jaFez, setJaFez] = useState(false);

useEffect(() => {
  const u = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
  const chave = u?.email || u?.nome || u?.username;
  if (chave && localStorage.getItem(`corte_${chave}`)) {
    setJaFez(true);
    onNavigate?.('perfil'); // ou mostre a mesma caixa "Veredicto já selado"
  }
}, []);

if (jaFez) return null;

  const questao = perguntasPrythian[indiceAtual];
  const progresso = ((indiceAtual + 1) / perguntasPrythian.length) * 100;

  const handleSelecionar = (opcao) => {
    setOpcaoSelecionada(opcao);
  };

  const handleAvancar = () => {
    if (!opcaoSelecionada) return;

    const novasRespostas = [...respostas, opcaoSelecionada.corte];
    setRespostas(novasRespostas);

    if (indiceAtual < perguntasPrythian.length - 1) {
      setIndiceAtual(indiceAtual + 1);
      setOpcaoSelecionada(null);
    } else {
      const contagem = novasRespostas.reduce((acc, corte) => {
        acc[corte] = (acc[corte] || 0) + 1;
        return acc;
      }, {});

      let corteVencedora = 'Primaveril';
      let maxPontos = 0;
      for (const [corte, pontos] of Object.entries(contagem)) {
        if (pontos > maxPontos) {
          maxPontos = pontos;
          corteVencedora = corte;
        }
      }
      const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
      const emailChave = usuarioSalvo?.email || usuarioSalvo?.nome || usuarioSalvo?.username;

      console.log('FIM DO TESTE. emailChave =', emailChave, '| corte =', corteVencedora);
      if (emailChave) {
        if (!localStorage.getItem(`corte_${emailChave}`)) {
          localStorage.setItem(`corte_${emailChave}`, JSON.stringify({ corte: corteVencedora }));
        }
      } else {
        console.warn('Corte NÃO salva: usuário sem e-mail/nome no localStorage (usuarioPrythian).');
      }
      
      setResultadoFinal(corteVencedora);
    }  
  };

  const estrelas = Array.from({ length: 120 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3.5 + 1,
    duration: Math.random() * 2 + 1,
    delay: Math.random() * 2,
  }));

  if (resultadoFinal) {
    const dadosCorte = detalhesCortes[resultadoFinal] || detalhesCortes['Primaveril'];
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100dvh',
          backgroundImage: `linear-gradient(rgba(5, 2, 15, 0.82), rgba(5, 2, 15, 0.95)), url(${fundoRevelacao})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#f3e8ff',
          fontFamily: "'Cormorant Garamond', serif",
          boxSizing: 'border-box',
          zIndex: 100,
          overflowX: 'hidden',
          overflowY: 'auto',
          scrollBehavior: 'smooth',
        }}
      >
        {/* ESTRELAS ANIMADAS DE FUNDO */}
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

        {/* ECRÃ 1: NOME DA CORTE EM DESTAQUE */}
        <section
          style={{
            width: '100%',
            height: '100dvh',
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            boxSizing: 'border-box',
            padding: '40px',
            position: 'relative',
            zIndex: 2,
            flexShrink: 0,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="pp-pill"
              style={{
                position: 'relative',
                border: '2px solid rgba(192, 132, 252, 0.95)',
                borderRadius: '60px',
                padding: '28px 80px',
                boxShadow: '0 0 70px rgba(168, 85, 247, 0.95), 0 0 35px rgba(192, 132, 252, 0.75), inset 0 0 25px rgba(192, 132, 252, 0.55)',
                background: 'rgba(88, 28, 135, 0.55)',
                backdropFilter: 'blur(14px)',
                zIndex: 2,
              }}
            >
              <h1 className="pp-corte-h1" style={{ fontSize: '48px', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#ffffff', margin: 0, textShadow: '0 0 35px rgba(216, 180, 254, 1), 0 0 15px #a855f7', letterSpacing: '4px', textAlign: 'center', fontWeight: '700' }}>
                {dadosCorte.titulo}
              </h1>
            </motion.div>
          </motion.div>

          <div style={{ position: 'absolute', bottom: '25px', fontSize: '12px', letterSpacing: '3px', color: 'rgba(255,255,255,0.75)', fontFamily: "'Cinzel', serif" }}>
            ↓ Role para baixo para ler a sua revelação ↓
          </div>
        </section>

        {/* ECRÃ 2: O VEREDICTO DO CALDEIRÃO E TEXTOS */}
        <section
          style={{
            width: '100%',
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            boxSizing: 'border-box',
            padding: '80px 40px',
            position: 'relative',
            zIndex: 2,
            flexShrink: 0,
          }}
        >
          <header style={{ width: '100%', textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '38px', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#ffffff', margin: 0, textShadow: '0 2px 20px rgba(168, 85, 247, 0.5)', letterSpacing: '2px' }}>
              O Veredicto do Caldeirão
            </h2>
          </header>

          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              textAlign: 'center',
              gap: '20px', 
              maxWidth: '820px', 
              width: '100%',
              margin: '0 auto',
              background: 'rgba(12, 8, 28, 0.8)',
              backdropFilter: 'blur(15px)',
              padding: '40px 45px',
              borderRadius: '20px',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.7)'
            }}
          >
            <p style={{ fontSize: '19px', lineHeight: '1.8', color: '#f3e8ff', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
              {dadosCorte.bloco1}
            </p>
            <p style={{ fontSize: '18px', lineHeight: '1.8', color: 'rgba(233, 213, 255, 0.9)', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
              {dadosCorte.bloco2}
            </p>
            <p style={{ fontSize: '18px', lineHeight: '1.8', color: 'rgba(233, 213, 255, 0.85)', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
              {dadosCorte.bloco3}
            </p>
            
            <div style={{ display: 'flex', gap: '16px', marginTop: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                onClick={() => {
                 const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
                 const nome = prompt("Digite o seu nome completo para o certificado:", usuarioSalvo?.nome || "");

                  if (nome) gerarCertificadoNovaAba(nome, dadosCorte.titulo);
                }}
                style={{
                  background: 'linear-gradient(135deg, #c084fc 0%, #9333ea 100%)',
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
                  boxShadow: '0 0 25px rgba(192, 132, 252, 0.8)',
                }}
              >
               Gerar Certificado Oficial
              </button>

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
                  boxShadow: '0 0 25px rgba(168, 85, 247, 0.7)',
                }}
              >
                Ver Perfil e Carteirinha ✦
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      className="pp-raiz"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100dvh',
        backgroundImage: `linear-gradient(rgba(5, 2, 15, 0.85), rgba(5, 2, 15, 0.95)), url(${fundoQuiz})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#f3e8ff',
        boxSizing: 'border-box',
        padding: '24px 48px',
        zIndex: 100,
        overflow: 'hidden',
      }}
    >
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

      <style>{`
        /* Tablet, notebook e Windows: menos espaço em cima */
        @media (min-width: 768px) {
          .pp-raiz { padding-top: clamp(12px, 2vh, 24px) !important; }
        }
        /* Tablet */
        @media (min-width: 768px) and (max-width: 1280px) {
          .pp-raiz { overflow-y: auto !important; }
          .pp-card { padding: 32px 36px !important; max-width: 820px !important; }
          .pp-pergunta { font-size: 22px !important; }
          .pp-opcao { font-size: 16px !important; }
          .pp-grid { gap: 14px !important; }
          .pp-pill { padding: 22px 44px !important; max-width: 92vw; box-sizing: border-box; }
          .pp-corte-h1 { font-size: clamp(26px, 4.4vw, 40px) !important; letter-spacing: 3px !important; }
        }
        /* Telas baixas (Windows com escala de 125% ou 150%) */
        @media (min-width: 768px) and (max-height: 760px) {
          .pp-raiz { overflow-y: auto !important; }
          .pp-card { padding: 28px 36px !important; gap: 20px !important; }
        }
      `}</style>

      <header style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '2.5px', fontFamily: "'Cinzel', serif", color: '#d8b4fe', fontWeight: '700' }}>
            PERGUNTA {indiceAtual + 1} DE {perguntasPrythian.length}
          </span>
          <span onClick={() => onNavigate?.('welcome')} style={{ fontSize: '12px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
            Sair do Quiz
          </span>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.15)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${progresso}%`, height: '100%', background: 'linear-gradient(90deg, #a855f7, #38bdf8)', transition: 'width 0.4s ease' }} />
        </div>
      </header>

      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, width: '100%', zIndex: 2 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={indiceAtual}
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -15 }}
            transition={{ duration: 0.35 }}
            className="pp-card"
            style={{
              background: 'rgba(18, 10, 42, 0.92)',
              backdropFilter: 'blur(25px)',
              border: '1.5px solid rgba(168, 85, 247, 0.45)',
              borderRadius: '24px',
              padding: '40px 48px',
              maxWidth: '900px',
              width: '100%',
              boxShadow: '0 30px 70px rgba(0,0,0,0.9)',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <h2 className="pp-pergunta" style={{ textAlign: 'center', fontSize: '20px', fontFamily: "'Cinzel', serif", color: '#ffffff', lineHeight: '1.4', margin: 0 }}>
              {questao.pergunta}
            </h2>

            <div className="pp-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {questao.opcoes.map((opcao) => {
                const selecionado = opcaoSelecionada?.letra === opcao.letra;
                return (
                  <div
                    key={opcao.letra}
                    onClick={() => handleSelecionar(opcao)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '16px 18px',
                      borderRadius: '12px',
                      background: selecionado ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.5), rgba(99, 102, 241, 0.5))' : 'rgba(28, 18, 58, 0.8)',
                      border: `1.5px solid ${selecionado ? '#c084fc' : 'rgba(196, 181, 253, 0.25)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ width: '28px', height: '28px', minWidth: '28px', borderRadius: '50%', background: selecionado ? '#a855f7' : 'rgba(255,255,255,0.12)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cinzel', serif", fontWeight: '700', fontSize: '12px' }}>
                      {opcao.letra}
                    </span>
                    <span className="pp-opcao" style={{ fontSize: '14px', color: '#f3e8ff', fontFamily: "system-ui, sans-serif" }}>
                      {opcao.texto}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
              <button
                disabled={!opcaoSelecionada}
                onClick={handleAvancar}
                style={{
                  background: opcaoSelecionada ? 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)' : 'rgba(255,255,255,0.1)',
                  color: opcaoSelecionada ? '#ffffff' : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  cursor: opcaoSelecionada ? 'pointer' : 'not-allowed',
                  fontFamily: "'Cinzel', serif",
                  fontWeight: '700',
                }}
              >
                {indiceAtual === perguntasPrythian.length - 1 ? 'Revelar Corte ✦' : 'Próxima Pergunta →'}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer style={{ textAlign: 'center', fontSize: '11px', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.7)', fontFamily: "'Cinzel', serif", zIndex: 2 }}>
        • O CALDEIRÃO OBSERVA AS SUAS ESCOLHAS •
      </footer>
    </div>
  );
}