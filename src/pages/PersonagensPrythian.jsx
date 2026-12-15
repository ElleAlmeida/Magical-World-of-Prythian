import React, { useState, useRef } from 'react'; // <--- O 'useRef' tem de constar aqui
import { motion, AnimatePresence } from 'framer-motion';
import { SABER_MAIS } from '../data/saberMais';
import { useMediaQuery } from '../hooks/useMediaQuery';
import fundoCasaVento from '/assets/FundodaCasadoVento.jpg';
import fundoElain from '/assets/FundoparaElain.jpg';
import fundoAmarantha from '/assets/TronodaAmarantha.jpg';
import fundoTamlin from '/assets/FundoCortePrimaveril.jpg'; 
import fundoRhysand from '/assets/CorteNoturna(Velaris).png';
import fundoEmerie from '/assets/FundoEmerie.png';
import fundoGwyn from '/assets/FundoGwyn.jpg'; 
import fundoLucien from '/assets/FundoLucien.png';
import fundoHelion from '/assets/FundoHelion.png';
import fundoEris from '/assets/FundoEris.png';
import fundoThesan from '/assets/FundoThesan.png';
import fundoTarquin from '/assets/FundoTarquin.png';
import fundoSuriel from '/assets/FundoSuriel.png';
import fundoKallias from '/assets/FundoKallias.png';
import fundoBeron from '/assets/FundoBeron.png';
import fundoReideHybern from '/assets/FundoReideHybern.png';

// ============================================================================
// COMO AJUSTAR A IMAGEM DE UM PERSONAGEM (cada um tem o seu próprio bloco abaixo)
// Mexa só nos números do personagem que quer ajustar: os outros não mudam.
//
// PÁGINA DO PERSONAGEM (computador):    alturaImg · posicaoBottom · descerImg · topTitulo · moverXImg
// PÁGINA DO PERSONAGEM (tablet/celular): alturaImgTablet · posicaoBottomTablet · descerImgTablet · topTituloTablet · moverXImgTablet
// CARD DA SELEÇÃO (computador):          escalaPainel · descerPainel
// CARD DA SELEÇÃO (tablet/celular):      escalaPainelTablet · descerPainelTablet
// OPCIONAIS (se não existirem, usa o padrão):
//   moverXImg / moverXImgTablet   → desloca a imagem na horizontal em px (negativo = esquerda)
//   alturaCaixa / alturaCaixaTablet → altura da área da imagem (padrão 72vh / 74vh)
//   alturaMaxImg                  → limite de altura da imagem (padrão 1350px)
// ============================================================================
const personagensData = [
  {
    id: 'rhysand',
    nome: 'RHYSAND',
    apelidoMarcante: '✦ MORTE ENCARNADA • O ROSTO DE SONHOS E PESADELOS ✦',
    corteLocal: 'Corte Noturna • A Cidade Starlight - Velaris',
    biografia: 'O mais poderoso Grão-Senhor da história de Prythian. Por trás da fachada fria e calculista que manteve perante o mundo para proteger o seu povo e Velaris, Rhysand esconde um coração compassivo, uma mente brilhante e uma devoção inabalável à sua Grã-Senhora e a Velaris.',
    corPrimaria: '#c084fc', // Roxo estelar elegante
    corSecundaria: '#38bdf8', 
    fundoImagem: fundoRhysand, // <--- Fundo claro e estrelado de Velaris
    // AURA DE LUZ ESTELAR EM TONS DE ROXO E AZUL CLARO QUE COMBINAM COM A ROUPA
    brilhoAura: 'radial-gradient(circle, rgba(192, 132, 252, 0.85) 0%, rgba(56, 189, 248, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/HighLordRhysand.png', // <--- Retrato do Rhysand
    alturaImg: '140%',
    alturaImgTablet: '123%',
    posicaoBottom: '-60px',
    posicaoBottomTablet: '-20px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    topTitulo: '-80px',
    topTituloTablet: '-50px',
    tipoEfeito: 'estrelas_rhys', // <--- Ativa as estrelas brilhantes
    referencias: [
      {
        titulo: 'Magia Estelar & Ilusões',
        descricao: 'Domínio absoluto sobre as sombras, manipulação da luz das estrelas e criação de ilusões mentais impenetráveis.',
      },
      {
        titulo: 'DAEMATI',
        descricao: 'Capacidades telepáticas e genéticas formidáveis que lhe permitem dobrar vontades e proteger os seus aliados.',
      },
      {
        titulo: 'Arquiteto da Paz',
        descricao: 'Liderança estratégica brilhante que garantiu a união de Prythian contra as trevas de Hybern.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    descerImgTablet: 0,
  },
  {
    id: 'feyre',
    nome: 'FEYRE ARCHERON',
    apelidoMarcante: '✦ QUEBRADORA DA MALDIÇÃO • PRINCESA DA PUTREFAÇÃO ✦',
    corteLocal: 'Corte Noturna • A Casa do Vento & Velaris',
    biografia: 'De caçadora humana a Grã-Senhora da poderosa Corte Noturna. Com o poder de todas as cortes a correr nas suas veias e uma alma de artista, Feyre transformou a dor em fúria criativa e lidera o seu povo ao lado de Rhysand com coragem, empatia e uma força inabalável.',
    corPrimaria: '#e2e8f0', // Prateado lunar brilhante
    corSecundaria: '#93c5fd', // Azul estelar suave
    fundoImagem: '/assets/FundoFeyre.png', // <--- O fundo da varanda com luar e montanhas
    // AURA DE LUZ DE LUAR PRATEADA E RADIANTE
    brilhoAura: 'radial-gradient(circle, rgba(226, 232, 240, 0.9) 0%, rgba(147, 197, 253, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Feyre.png', // <--- O retrato deslumbrante da Feyre
    alturaImg: '130%',
    alturaImgTablet: '130%',       // Altura generosa para destacar o vestido e os detalhes
    posicaoBottom: '-60px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-80px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- Estrelas mágicas a cintilar pela tela
    referencias: [
      {
        titulo: 'Magia de Todas as Cortes',
        descricao: 'A capacidade única de canalizar os dons ancestrais de Prythian, desde o fogo até à água e à luz estelar.',
      },
      {
        titulo: 'Dom da Metamorfose',
        descricao: 'A habilidade de assumir a forma alada illyriana e manipular a matéria através da sua arte e poder feérico.',
      },
      {
        titulo: 'Grã-Senhora de Velaris',
        descricao: 'Liderança justa, feroz e compassiva que protege a cidade estelar e une as cortes contra as maiores ameaças.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    posicaoBottomTablet: '-60px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'nestha',
    nome: 'NESTHA ARCHERON',
    apelidoMarcante: '✦ SENHORA DA MORTE • RAINHA DAS RAINHAS ✦',
    corteLocal: 'Corte Noturna • Casa do Vento',
    biografia: 'Indomável e forjada pelo fogo primordial do Caldeirão, Nestha carrega uma força antiga e letal que desafia até os mais poderosos Grão-Senhores. Como uma verdadeira Valquíria, ela transformou a sua dor em uma lâmina inquebrável para proteger aqueles que ama.',
    corPrimaria: '#7dd3fc', 
    corSecundaria: '#c084fc', 
    fundoImagem: fundoCasaVento,
    brilhoAura: 'rgba(125, 211, 252, 0.65)',
    imagemPng: '/assets/PersonagemLadyofDeath.png',
    // PROPORÇÕES INDIVIDUAIS DA NESTHA
    alturaImg: '150%',       // <--- Podes aumentar livremente aqui
    posicaoBottom: '-120px',
    alturaImgTablet: '140%', 
    escalaPainel: 1, // <--- Toca o fundo
    topTitulo: '-80px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,        // <--- Posição individual do nome no topo
    referencias: [
      {
        titulo: 'CHAMAS PRATEADAS',
        descricao: 'Um poder letal e antigo roubado do Caldeirão, capaz de subjugar e consumir a força vital dos inimigos através de chamas prateadas.',
      },
      {
        titulo: 'ATROADORA - GWASSEG',
        descricao: 'A espada lendária que ela mesma forjou nas profundezas da Casa do Vento, imbuída com a sua fúria e dotada de uma lâmina implacável.',
      },
      {
        titulo: 'A Harpa da Morte & Tesouro Dread',
        descricao: 'Possui uma conexão instintiva e profunda com os objetos antigos do Tesouro Dread, manipulando o espaço, o tempo e os mortos.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    posicaoBottomTablet: '-120px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'elain',
    nome: 'ELAIN ARCHERON',
    apelidoMarcante: '✦ A VISONÁRIA ✦',
    corteLocal: 'Corte Noturna • Cidade de Luz Estrelar - Velaris',
    biografia: 'Dotada de uma beleza etérea e de um dom místico para a vidência, Elain vê os fios do destino e sussurra verdades ocultas. Com um coração sensível e uma profunda ligação à terra, ela cultiva jardins de luz e flores mágicas.',
    corPrimaria: '#f472b6', 
    corSecundaria: '#fb7185', 
    fundoImagem: fundoElain,
    brilhoAura: 'radial-gradient(circle, rgba(244, 114, 182, 0.8) 0%, rgba(251, 113, 133, 0.35) 45%, transparent 75%)',
    imagemPng: '/assets/ElainArcheron.png',
    // PROPORÇÕES INDIVIDUAIS DA ELAIN
    alturaImg: '145%',       // <--- Podes aumentar livremente aqui
    posicaoBottom: '-80px',  // <--- Toca o fundo
    topTitulo: '-80px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,        // <--- Posição individual do nome no topo
    referencias: [
      {
        titulo: 'Dom da Vidência',
        descricao: 'Visões involuntárias e premonições cristalinas do futuro que revelam segredos cruciais sobre a guerra e o destino de Prythian.',
      },
      {
        titulo: 'Espírito Sensível e Letal',
        descricao: 'Sob a sua aparente delicadeza reside a coragem silenciosa de uma vidente que surpreende até os Grão-Senhores.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '123%',
    posicaoBottomTablet: '0px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'azriel',
    nome: 'AZRIEL',
    apelidoMarcante: '✦ ENCANTADOR DE SOMBRAS ✦',
    corteLocal: 'Corte Noturna • Casa do Vento & Espionagem',
    biografia: 'Silencioso, letal e envolto em sombras, Azriel é o mestre dos espiões da Corte Noturna. Com asas formidáveis e as suas adagas sussurrantes, ele caminha nos recantos mais sombrios de Prythian para proteger Velaris de qualquer ameaça.',
    corPrimaria: '#38bdf8', // Azul cristalino / gelo brilhante
    corSecundaria: '#818cf8', // Tom etéreo que combina com o cenário noturno
    fundoImagem: '/assets/FundoCorteNoturnaAzriel.png', // <--- O fundo estelar e arquitetónico que escolheste
    // AURA DE LUZ AZULADA E CRISTALINA QUE COMBINA COM O FUNDO E A ARMADURA
   brilhoAura: 'radial-gradient(circle, rgba(56, 189, 248, 0.85) 0%, rgba(14, 165, 233, 0.45) 50%, rgba(2, 132, 199, 0.15) 75%, transparent 90%)',
    imagemPng: '/assets/PersonagemAzriel.png', // <--- O retrato incrível do Azriel
    alturaImg: '200%',
    alturaImgTablet: '190%',      // <--- tamanho na página dele (pode aumentar: 170%, 190%...)
    posicaoBottom: '0px',
    posicaoBottomTablet: '-0px',
    descerImg: 25,           // <--- desce a imagem até tocar o fundo da tela (% da altura dela)
    escalaPainel:  1.5,       // <--- tamanho só no painel da seleção
    escalaPainelTablet: 1.1,
    descerPainel: 19,
    descerPainelTablet: 20,        // <--- desce a imagem até tocar a base do painel (%)
    topTitulo: '-50px',
    tipoEfeito: 'estrelas_rhys', // Reutilizamos as estrelas/partículas brilhantes para combinar com a noite
    referencias: [
      {
        titulo: 'Manipulação de Sombras & Furtividade',
        descricao: 'Capacidade milenar de se fundir com a escuridão, mover-se sem ser visto e usar as sombras como extensões letais.',
      },
      {
        titulo: 'As Adagas Silenciosas',
        descricao: 'Especialista incomparável no combate corpo a corpo, armado com lâminas encantadas que encontram sempre o alvo.',
      },
      {
        titulo: 'Coração Leal & Protetor',
        descricao: 'Sob o seu exterior frio e implacável, carrega uma devoção feroz aos seus irmãos de armas e à paz de Velaris.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    descerImgTablet: 25,
    topTituloTablet: '-50px',
  },
   {
    id: 'cassian',
    nome: 'CASSIAN',
    apelidoMarcante: '✦ O Senhor da Guerra • General dos Exércitos Illyrianos ✦',
    corteLocal: 'Corte Noturna • Montanhas de Illyria & Velaris',
    biografia: 'O guerreiro mais letal da história de Illyria. Com sete sifões escarlates como sangue e um coração ferozmente leal, Cassian lidera os exércitos da Corte Noturna com uma força indomável, paixão ardente e uma coragem lendária em qualquer campo de batalha.',
    corPrimaria: '#f97316', // Laranja fogo / Âmbar guerreiro
    corSecundaria: '#fbbf24', // Dourado solar das montanhas
    fundoImagem: '/assets/FundoCassian.png', // <--- O fundo épico das montanhas nevadas ao entardecer
    // AURA DE LUZ QUENTE E ÁMBAR A COMBINAR COM O SOL NAS MONTANHAS
    brilhoAura: 'radial-gradient(circle, rgba(249, 115, 22, 0.85) 0%, rgba(251, 191, 36, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/Cassian.png', // <--- O retrato imponente do Cassian
    alturaImg: '138%',       // Altura generosa para destacar o porte físico e as asas
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-50px',
    topTituloTablet: '-50px',
    alturaImgTablet: '120%',
    moverXImgTablet: '10px',
    posicaoBottomTablet: '-15px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'fagulhas_cassian', // <--- Ativa partículas de brasas/fagulhas quentes
    referencias: [
      {
        titulo: 'Sete Sifões Escarlates',
        descricao: 'Canalizam o seu poder bruto e devastador de batalha em rajadas de energia pura e escudos impenetráveis.',
      },
      {
        titulo: 'Mestre da Lâmina & Sifões',
        descricao: 'Estrategista nato, general implacável e o lutador mais temido de todo o continente feérico.',
      },
      {
        titulo: 'Espírito Indomável & Protetor',
        descricao: 'Sob a sua força colossal reside uma lealdade inabalável e uma alma apaixonada que defende Velaris até ao fim.',
      },
    ],
  },
  {
    id: 'morringa',
    nome: 'MORRIGAN',
    apelidoMarcante: '✦ A Morrigán • A Alma da Verdade e da Liberdade ✦',
    corteLocal: 'Corte Noturna • O Coração de Velaris',
    biografia: 'Prima de Rhysand e uma das guerreiras mais formidáveis de Prythian. Conhecida como a Morrigan, ela é a personificação da verdade, possuindo um poder devastador oculto sob um sorriso cativante e uma paixão indomável pela liberdade.',
    corPrimaria: '#f59e0b', // Dourado radiante do entardecer
    corSecundaria: '#fbbf24', // Tom solar brilhante
    fundoImagem: '/assets/FundoMorringa.png', // <--- O fundo do salão dourado ao entardecer
    // AURA DE LUZ DOURADA DO ENTRARDECER ENVOLVENTE
    brilhoAura: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 0%, rgba(217, 119, 6, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Morrigan_Mor.png', // <--- O retrato elegante da Morrigan
    alturaImg: '130%',       // Altura generosa para destacar o retrato
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-70px',
    escalaPainelTablet: 0.71,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- Estrelas mágicas a cintilar pela tela
    referencias: [
      {
        titulo: 'Poder de Verdade & Destruição',
        descricao: 'Uma força ancestral devastadora capaz de estilhaçar qualquer oponente quando a sua ira é desperta.',
      },
      {
        titulo: 'Guardiã da Liberdade',
        descricao: 'Espírito livre que rejeitou as amarras das cortes tradicionais para lutar pela paz ao lado de Rhysand e Feyre.',
      },
      {
        titulo: 'Símbolo de Esperança',
        descricao: 'A alegria e a lealdade feroz que sustentam o núcleo mais íntimo da Corte Noturna de Velaris.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '118%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
    moverXImgTablet: '20px',
  },
   {
    id: 'amren',
    nome: 'AMREN',
    apelidoMarcante: '✦ ANJO DA MORTE • O TERROR DAS LENDAS ANTIGAS ✦',
    corteLocal: 'Corte Noturna • A Cidade Estelar',
    biografia: 'Uma criatura de maldade primordial e fogo antigo enclausurada numa forma feérica. Vice-comandante da Corte Noturna, Amren possui uma ferocidade aterrorizante, um apetite voraz por joias e sangue, e uma lealdade inabalável a Rhysand e Velaris.',
    corPrimaria: '#c084fc', // Roxo místico e profundo
    corSecundaria: '#e879f9', // Tom prateado/violeta brilhante
    fundoImagem: '/assets/FundoAmren.png', // <--- O fundo místico roxo
    // AURA DE LUZ PRATEADA E VIOLETA PENETRANTE
    brilhoAura: 'radial-gradient(circle, rgba(192, 132, 252, 0.85) 0%, rgba(147, 51, 234, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/PersonagemAmren.png', // <--- O retrato marcante da Amren
    alturaImg: '135%',       // Altura generosa para destacar o retrato
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-30px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- Estrelas mágicas a cintilar pela tela
    referencias: [
      {
        titulo: 'Poder Primordial Oculto',
        descricao: 'Uma entidade de fogo e destruição contida numa forma feérica, capaz de estilhaçar exércitos.',
      },
      {
        titulo: 'Mente Estratégica & Antiga',
        descricao: 'Conhecedora de segredos milenares e línguas esquecidas que antecedem a própria criação do mundo.',
      },
      {
        titulo: 'Vice-Comandante de Velaris',
        descricao: 'A força implacável e o intelecto frio que protegem o núcleo da Corte Noturna com punho de ferro.',
      },
    ],
    alturaImgTablet: '120%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
   {
    id: 'nualaecreweedin',
    nome: 'NUALA & CERRIDWEN',
    apelidoMarcante: '✦ As Feiticeiras Sombrias • Mensageiras de Velaris ✦',
    corteLocal: 'Corte Noturna • A Casa do Vento & Segredos',
    biografia: 'As gémeas meio-wraiths que servem na Casa do Vento. Mestras na arte da discrição, de caminhar invisíveis pelas sombras e de escutar os sussurros de todo o continente, Nuala e Cerridwen guardam os segredos mais profundos da Corte Noturna com lealdade inabalável.',
    corPrimaria: '#c084fc', // Roxo mágico e místico
    corSecundaria: '#e879f9', // Tom rosado/púrpura suave
    fundoImagem: '/assets/FundodaNuala.png', // <--- O fundo místico das cartas roxas
    // AURA DE LUZ ROXA PROFUNDA E ENVOLVENTE
    brilhoAura: 'radial-gradient(circle, rgba(192, 132, 252, 0.85) 0%, rgba(147, 51, 234, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/NualaeCreweedin.png', // <--- O retrato das gémeas
    alturaImg: '130%',       // Altura generosa para destacar o retrato duplo
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-50px',
    escalaPainelTablet: 0.71,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- Reutiliza as estrelas brilhantes do Rhysand
    referencias: [
      {
        titulo: 'Arte das Sombras & Invisibilidade',
        descricao: 'A capacidade congénita de se tornarem intangíveis e invisíveis, movendo-se sem que ninguém perceba a sua presença.',
      },
      {
        titulo: 'Espionagem & Sussurros',
        descricao: 'Recolha impecável de informações vitais por todo o reino, servindo como os olhos e ouvidos discretos de Rhysand e Feyre.',
      },
      {
        titulo: 'Acolhimento e Empatia',
        descricao: 'Apesar de serem espiãs letais nas sombras, possuem um lado caloroso e protetor — sendo essenciais para ajudar Elain Archeron a se adaptar à vida feérica por meio da amizade e da rotina tranquila na cozinha.',
      },
    ],
    alturaImgTablet: '115%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
   {
    id: 'lucien',
    nome: 'LUCIEN VANSERRA',
    apelidoMarcante: '✦ O Embaixador • Olho de Fogo e Outono ✦',
    corteLocal: 'Corte Outonal • A Mansão e Bosques Dourados',
    biografia: 'Embaixador da Corte Outonal e mestre em diplomacia, Lucien carrega o poder do fogo, folhas outonais e um olho mecânico encantado. Entre lealdades divididas e um passado complexo, ele destaca-se pela sua astúcia, elegância e um coração resiliente.',
    corPrimaria: '#f97316', // Laranja outono / Âmbar solar
    corSecundaria: '#fbbf24', // Dourado brilhante
    fundoImagem: fundoLucien,
    brilhoAura: 'radial-gradient(circle, rgba(249, 115, 22, 0.85) 0%, rgba(251, 191, 36, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/LucienVanserra.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-80px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'fagulhas_cassian', // Reutiliza as fagulhas/partículas quentes que combinam perfeitamente com o outono
    referencias: [
      {
        titulo: 'Magia de Fogo e Ilusão',
        descricao: 'Capacidade de manipular chamas, calor e criar projeções ilusórias refinadas.',
      },
      {
        titulo: 'O Olho Mecânico Místico',
        descricao: 'Um presente mágico que lhe permite enxergar além da matéria, feitiços e energias ocultas.',
      },
      {
        titulo: 'Mente Diplomática',
        descricao: 'Uma astúcia política incomparável para navegar entre as intrigas das Cortes de Prythian.',
      },
    ],
    alturaImgTablet: '125%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
    {
    id: 'vassa',
    nome: 'VASSA',
    apelidoMarcante: '✦ RAINHA MORTAL • O PÁSSARO DE FOGO ✦',
    corteLocal: 'Terras Mortais • O Lago de Koschei',
    biografia: 'Rainha mortal amaldiçoada por Koschei, um dos Deuses Antigos. De dia, arde como um Pássaro de Fogo; à noite, volta a ser mulher. Presa ao lago do seu algoz por uma maldição que corre no sangue, Vassa transforma o fogo que a consome em luz e coragem.',
    corPrimaria: '#fb923c',
    corSecundaria: '#fbbf24',
    fundoImagem: '/assets/FundoVassa.jpeg',
    brilhoAura: 'radial-gradient(circle, rgba(251, 146, 60, 0.9) 0%, rgba(251, 191, 36, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Vassa.png',
    alturaImg: '135%',
    posicaoBottom: '-80px',
    topTitulo: '-50px',
    escalaPainelTablet: 0.71,
    descerPainelTablet: 0,
    tipoEfeito: 'fagulhas_cassian',
    referencias: [
      {
        titulo: 'O Pássaro de Fogo',
        descricao: 'Por obra da maldição, Vassa arde em chamas como uma ave de fogo durante o dia, e volta à forma de mulher à noite.',
      },
      {
        titulo: 'A Maldição de Koschei',
        descricao: 'Tecida no seu sangue, a maldição a liga ao lago do Deus Antigo. Nem Helion nem Feyre conseguiram quebrá-la.',
      },
      {
        titulo: 'Tempo Emprestado',
        descricao: 'Koschei lhe concedeu uma trégua temporária, que a deixa viver nas Terras Mortais, até o dia de voltar ao lago.',
      },
    ],
    alturaImgTablet: '115%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
   {
    id: 'eris',
    nome: 'ERIS VANSERRA',
    apelidoMarcante: '✦ O Herdeiro de Fogo • Astúcia nas Sombras ✦',
    corteLocal: 'Corte Outonal • Salões de Poder e Intriga',
    biografia: 'O astuto e enigmático herdeiro da Corte Outonal. Por trás de uma fachada de frieza e cálculo político, Eris esconde uma mente brilhante, uma força letal com o fogo e segredos profundos que podem mudar o destino de Prythian.',
    corPrimaria: '#ea580c', // Laranja fogo intenso / Âmbar abrasador
    corSecundaria: '#fbbf24', // Dourado faiscante
    fundoImagem: fundoEris,
    brilhoAura: 'radial-gradient(circle, rgba(234, 88, 12, 0.9) 0%, rgba(251, 191, 36, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Eris_1.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-75px',
    escalaPainelTablet: 0.70,
    descerPainelTablet: 0,
    tipoEfeito: 'fagulhas_cassian', // Partículas de brasas e fagulhas de outono a envolvê-lo
    referencias: [
      {
        titulo: 'Chamas Douradas & Poder',
        descricao: 'Controle magistral sobre o fogo e rajadas de calor devastadoras em combate.',
      },
      {
        titulo: 'Mente Político-Estratégica',
        descricao: 'Um jogador mestre nas intrigas e nos jogos de poder entre as cortes.',
      },
      {
        titulo: 'Alianças Ocultas',
        descricao: 'Um intelecto afiado que joga em vários tabuleiros para proteger os seus próprios desígnios.',
      },
    ],
    alturaImgTablet: '115%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
    {
    id: 'jurian',
    nome: 'JURIAN',
    apelidoMarcante: '✦ COMANDANTE DOS HOMENS • O ESPIÃO DE HYBERN ✦',
    corteLocal: 'Terras Mortais • Exércitos Humanos',
    biografia: 'Comandante humano da guerra de há quinhentos anos, aprisionado por Amarantha e trazido de volta pelo Caldeirão. Aparentemente a serviço de Hybern, Jurian jogou um jogo duplo, e foi ele quem trouxe um exército mortal para lutar ao lado de Rhysand.',
    corPrimaria: '#f59e0b', // Âmbar de outono
    corSecundaria: '#fde68a', // Dourado claro
    fundoImagem: '/assets/FundoJurian.jpg', // <--- A floresta dourada de outono
    brilhoAura: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 0%, rgba(253, 230, 138, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/ReiJurian.png',
    alturaImg: '140%',       // <--- tamanho na página dele
    posicaoBottom: '-80px',
    // descerImg: 0,         // <--- se sobrar espaço embaixo
    // escalaPainel: 1,      // <--- tamanho só no painel da seleção
    topTitulo: '-75px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'polen',     // <--- partículas douradas, como os vaga-lumes da floresta
    referencias: [
      {
        titulo: 'Comandante de Guerra',
        descricao: 'Liderou forças humanas na guerra de há cinco séculos, e carrega a experiência de quem viu o mundo mudar.',
      },
      {
        titulo: 'O Jogo Duplo',
        descricao: 'Fingiu lealdade a Hybern enquanto trabalhava em segredo ao lado da aliança entre feéricos e mortais.',
      },
      {
        titulo: 'O Exército Mortal',
        descricao: 'Na batalha final, trouxe um exército humano para apoiar Rhysand contra Hybern.',
      },
    ],
    alturaImgTablet: '120%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
    {
    id: 'miryam',
    nome: 'MIRYAM',
    apelidoMarcante: '✦ A CURANDEIRA REBELDE • ESPOSA DE DRAKON ✦',
    corteLocal: 'Terras Mortais • Legiões de Drakon',
    biografia: 'Nascida escrava, meio-humana e meio-feérica, Miryam fez da cura a sua arma na guerra de há quinhentos anos. Curandeira dos rebeldes mortais e parceira de Drakon, voltou para lutar contra Hybern ao lado das legiões de Serafins.',
    corPrimaria: '#fcd34d', // Dourado de trigo
    corSecundaria: '#f9a8d4', // Rosa dos lírios do corpete
    fundoImagem: '/assets/FundoMiriam.jpg', // <--- O vale dourado com cristais
    brilhoAura: 'radial-gradient(circle, rgba(252, 211, 77, 0.85) 0%, rgba(249, 168, 212, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/PrincesaMiriam.png',
    alturaImg: '140%',       // <--- tamanho na página dela
    posicaoBottom: '-80px',
    // descerImg: 0,         // <--- se sobrar espaço embaixo
    // escalaPainel: 1,      // <--- tamanho só no painel da seleção
    topTitulo: '-80px',
    escalaPainelTablet: 0.71,
    descerPainelTablet: 0,
    tipoEfeito: 'polen',     // <--- partículas douradas, como as do fundo
    referencias: [
      {
        titulo: 'A Mão que Cura',
        descricao: 'Curandeira habilidosa, serviu o exército rebelde humano e salvou vidas nos piores dias da guerra.',
      },
      {
        titulo: 'Libertadora',
        descricao: 'Nascida escrava, ajudou a libertar milhares de humanos escravizados da Terra Negra.',
      },
      {
        titulo: 'Esposa de Drakon',
        descricao: 'Ao lado do marido e das legiões de Serafins, voltou para lutar contra Hybern.',
      },
    ],
    alturaImgTablet: '115%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
    {
    id: 'drakon',
    nome: 'DRAKON',
    apelidoMarcante: '✦ PRÍNCIPE DOS SERAFINS • SENHOR DE CRETEA ✦',
    corteLocal: 'Cretea • Os Serafins',
    biografia: 'Príncipe dos Serafins, os feéricos alados, Drakon abandonou um noivado com uma rainha cruel para libertar Miryam e lutar ao lado dos rebeldes humanos. Hoje governa Cretea, um refúgio escondido onde humanos e feéricos vivem em paz, e voltou à guerra para enfrentar Hybern.',
    corPrimaria: '#e9c46a', // Ouro antigo
    corSecundaria: '#fef3c7', // Marfim dourado
    fundoImagem: '/assets/FundoDrakon.jpg', // <--- O portal dourado com os anjos
    brilhoAura: 'radial-gradient(circle, rgba(233, 196, 106, 0.85) 0%, rgba(254, 243, 199, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/Drakon.png',
    alturaImg: '145%',       // <--- tamanho na página dele (a imagem é larga: veja o passo 4)
    posicaoBottom: '-80px',
    // descerImg: 0,         // <--- se sobrar espaço embaixo
    escalaPainel: 1.1,      // <--- tamanho só no painel da seleção (as asas são largas)
    topTitulo: '-80px',
    escalaPainelTablet: 0.75,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- brilhos dourados, como a poeira do portal
    referencias: [
      {
        titulo: 'Príncipe dos Serafins',
        descricao: 'Feérico alado de magia antiga, capaz de feitos como abrir o mar para salvar os seus.',
      },
      {
        titulo: 'Aliado dos Rebeldes',
        descricao: 'Rompeu um noivado cruel e uniu o seu exército aos humanos na guerra de há cinco séculos.',
      },
      {
        titulo: 'Senhor de Cretea',
        descricao: 'Governa, ao lado de Miryam, um refúgio escondido onde mortais e feéricos vivem juntos.',
      },
    ],
    alturaImgTablet: '125%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
  {
    id: 'gwyn',
    nome: 'GWYN BERDARA',
    apelidoMarcante: '✦ A Sacerdotisa Valquíria • Luz nas Trevas ✦',
    corteLocal: 'Corte Noturna • A Biblioteca da Casa do Vento',
    biografia: 'Uma sacerdotisa da Biblioteca de Windhaven que encontrou na amizade com Nestha e Emerie a força para sarar as suas feridas e despertar o seu potencial como Valquíria. Doce, resiliente e dotada de uma agilidade impressionante.',
    corPrimaria: '#f59e0b', // Dourado do entardecer
    corSecundaria: '#fbbf24',
    fundoImagem: fundoGwyn,
    brilhoAura: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 0%, rgba(217, 119, 6, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/GwySacerdotisa.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-75px',
    escalaPainelTablet: 0.72,
    descerPainelTablet: 0,
    tipoEfeito: 'polen', // Luz de entardecer / partículas quentes
    referencias: [
      {
        titulo: 'Sacerdotisa da Biblioteca',
        descricao: 'Conhecedora profunda de textos antigos, segredos e lendas ancestrais guardadas na Casa do Vento.',
      },
      {
        titulo: 'Treino de Valquíria',
        descricao: 'Superação pessoal e agilidade letal nos treinos de combate ao lado das suas irmãs de armas.',
      },
      {
        titulo: 'Espírito Luminoso',
        descricao: 'Uma força interior inabalável que brilha mesmo após enfrentar os seus maiores medos e sombras.',
      },
      
    ],
  
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '115%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'emerie',
    nome: 'EMERIE',
    apelidoMarcante: '✦ A Valquíria Illyriana • Coragem de Aço ✦',
    corteLocal: 'Corte Noturna • As Montanhas de Illyria & A Casa do Vento',
    biografia: 'Uma illyriana de espírito inquebrável que superou o confinamento e as limitações impostas às fêmeas de sua raça. Ao lado de Nestha e Gwyn, Emerie forjou-se como uma verdadeira Valquíria, encontrando na irmandade a força para erguer suas asas e lutar.',
    corPrimaria: '#f59e0b', // Dourado solar / Âmbar acolhedor
    corSecundaria: '#fbbf24', // Dourado brilhante
    fundoImagem: fundoEmerie,
    brilhoAura: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 0%, rgba(217, 119, 6, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/EmerieValquiria.png',
    alturaImg: '160%',
    posicaoBottom: '-120px',
    topTitulo: '-60px',
    escalaPainel: 1.5,       // <--- tamanho só no painel da seleção
    descerPainel: 19,
    escalaPainelTablet: 0.95,
    descerPainelTablet: 10,        // <--- desce a imagem até tocar a base do painel (%)
    tipoEfeito: 'polen', // Partículas de luz de sol / pólen a lembrar a floresta dourada
    referencias: [
      {
        titulo: 'Espírito Valquíria',
        descricao: 'Coragem indomável e treino rigoroso nas artes de combate com espada e escudo.',
      },
      {
        titulo: 'Asas Illyrianas',
        descricao: 'A herança de voo e força das montanhas, agora usadas com orgulho e liberdade.',
      },
      {
        titulo: 'Irmandade Inquebrável',
        descricao: 'O laço profundo com Nestha e Gwyn que transformou sua dor em uma força imparável.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '155%',
    posicaoBottomTablet: '-120px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'tarquin',
    nome: 'TARQUIN',
    apelidoMarcante: '✦ Grão-Senhor da Corte Estival • Senhor das Marés ✦',
    corteLocal: 'Corte Estival • O Palácio de Água e Sol',
    biografia: 'O carismático e progressista Grão-Senhor da Corte Veranesca. Com um encanto natural, olhos magnéticos e total domínio sobre a água e as marés, Tarquin valoriza a liberdade, a justiça e a beleza vibrante do seu reino costeiro.',
    corPrimaria: '#0ea5e9', // Azul oceano profundo e cristalino
    corSecundaria: '#38bdf8', // Azul celeste brilhante
    fundoImagem: fundoTarquin,
    brilhoAura: 'radial-gradient(circle, rgba(14, 165, 233, 0.85) 0%, rgba(56, 189, 248, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Tarquinzinho.png',
    alturaImg: '140%',
    posicaoBottom: '-80px',
    topTitulo: '-75px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // Partículas brilhantes e fluidas que combinam com a água e o clima sereno
    referencias: [
      {
        titulo: 'Magia de Água & Marés',
        descricao: 'Domínio absoluto sobre correntes marítimas, hidrokinesis e rajadas de energia líquida.',
      },
      {
        titulo: 'Liderança Progressista',
        descricao: 'Um governante jovem, justo e determinado a construir um futuro melhor para o seu povo.',
      },
      {
        titulo: 'Carisma Magnético',
        descricao: 'Uma presença contagiante e calorosa que inspira lealdade em aliados e admiradores.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '130%',
    posicaoBottomTablet: '-80px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'tamlin',
    nome: 'TAMLIN',
    apelidoMarcante: '✦ Grão-Senhor da Corte Primaveril • O Protetor da Terra ✦',
    corteLocal: 'Corte Primaveril • Mansão e Campos Verdes',
    biografia: 'Governante feroz e protetor da Corte Primaveril, Tamlin possui uma força bruta devastadora ligada à terra e a capacidade de se transformar numa fera letal. Sob a sua tutela, a corte guarda as fronteiras com rigor contra as ameaças de Hybern.',
    corPrimaria: '#facc15', 
    corSecundaria: '#fde047', 
    fundoImagem: fundoTamlin, // <--- Fundo da floresta com raios de sol
    brilhoAura: 'radial-gradient(circle, rgba(250, 204, 21, 0.9) 0%, rgba(234, 179, 8, 0.5) 40%, transparent 75%)',
    imagemPng: '/assets/Tamlin-CortePrimaveril.png', // <--- Retrato do Tamlin
    alturaImg: '145%',
    posicaoBottom: '-60px',
    topTitulo: '-50px',
    escalaPainelTablet: 0.75,
    descerPainelTablet: 0,
    tipoEfeito: 'polen',
    referencias: [
      {
        titulo: 'Magia da Terra & Metamorfose',
        descricao: 'Poder absoluto sobre a natureza, com a habilidade de assumir a forma de uma criatura monstruosa e letal em combate.',
      },
      {
        titulo: 'Guardião das Fronteiras',
        descricao: 'Liderança firme e inabalável na defesa dos territórios primaveris e das mansões ancestrais contra inimigos externos.',
      },
      {
        titulo: 'Poder Bruto Letal',
        descricao: 'Rajadas de energia e força física descomunal capazes de destruir barreiras e subjugar oponentes.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '135%',
    posicaoBottomTablet: '-60px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'helion',
    nome: 'HELION',
    apelidoMarcante: '✦ Grão-Senhor da Corte Diurna • O Senhor dos Céus ✦',
    corteLocal: 'Corte Diurna • O Palácio de Sol e Luz',
    biografia: 'O carismático e poderoso Grão-Senhor da Corte Diurna. Mestre da luz pura, do voo e guardião de conhecimentos ancestrais e feitiços há muito esquecidos. Sob o seu sorriso encantador reside uma força indomável capaz de iluminar todo o continente.',
    corPrimaria: '#eab308', // Dourado solar intenso
    corSecundaria: '#fde047', // Brilho de sol puro
    fundoImagem: fundoHelion,
    brilhoAura: 'radial-gradient(circle, rgba(234, 179, 8, 0.85) 0%, rgba(250, 204, 21, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Helion.png',
    alturaImg: '140%',
    posicaoBottom: '-70px',
    topTitulo: '-60px',
    escalaPainelTablet: 0.77,
    descerPainelTablet: 0,
    tipoEfeito: 'polen', // Partículas de luz de sol brilhantes
    referencias: [
      {
        titulo: 'Magia de Luz Solar Pura',
        descricao: 'Controle absoluto sobre raios, claridade solar e energias radiantes de cura e destruição.',
      },
      {
        titulo: 'Voo e Domínio dos Céus',
        descricao: 'Capacidade de planar e voar livremente pelos céus com majestade incomparável.',
      },
      {
        titulo: 'Guardião de Segredos Ancestrais',
        descricao: 'Detentor de bibliotecas e pergaminhos milenares com feitiços que moldaram o mundo.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '140%',
    posicaoBottomTablet: '-70px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'thesan',
    nome: 'THESAN',
    apelidoMarcante: '✦ Grão-Senhor da Corte Crepuscular • O Curandeiro de Luz ✦',
    corteLocal: 'Corte Crepuscular • O Templo de Dawn',
    biografia: 'O bondoso e brilhante Grão-Senhor da Corte Crepuscular. Conhecido por sua sabedoria, empatia e pelo poder incomparável da luz solar curativa, Thesan governa com compaixão e uma graça magnética que inspira todo o seu povo.',
    corPrimaria: '#f59e0b', // Dourado solar suave e acolhedor
    corSecundaria: '#fde047', // Brilho de sol radiante
    fundoImagem: fundoThesan,
    brilhoAura: 'radial-gradient(circle, rgba(245, 158, 11, 0.85) 0%, rgba(253, 224, 71, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Thesan.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-60px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'polen', // Partículas de luz de sol dourada
    referencias: [
      {
        titulo: 'Magia de Cura Solar',
        descricao: 'O dom supremo de restaurar a vida, fechar feridas graves e purificar energias com luz solar.',
      },
      {
        titulo: 'Sabedoria e Compaixão',
        descricao: 'Uma liderança pacífica e justa, sempre pronta a estender a mão aos necessitados.',
      },
      {
        titulo: 'Afinidade com a Aurora',
        descricao: 'Conexão profunda com os primeiros raios de sol e a renovação de todas as manhãs.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '135%',
    posicaoBottomTablet: '-70px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },{
    id: 'beron',
    nome: 'BERON VANSERRA',
    apelidoMarcante: '✦ Grão-Senhor da Corte Outonal • O Senhor das Chamas ✦',
    corteLocal: 'Corte Outonal • O Trono de Fogo e Folhas',
    biografia: 'O implacável e severo Grão-Senhor da Corte Outonal. Pai de Eris, Lucien e dos demais herdeiros, Beron comanda o seu reino com punho de ferro, astúcia política implacável e um poder ancestral ligado às chamas e ao outono.',
    corPrimaria: '#d97706', // Dourado escuro / Âmbar solar intenso
    corSecundaria: '#fbbf24', // Dourado brilhante de entardecer
    fundoImagem: fundoBeron,
    brilhoAura: 'radial-gradient(circle, rgba(217, 119, 6, 0.9) 0%, rgba(251, 191, 36, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Beron.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-60px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'fagulhas_cassian', // Fagulhas e partículas quentes de entardecer
    referencias: [
      {
        titulo: 'Poder das Chamas Ancestrais',
        descricao: 'Controle implacável sobre o fogo, calor abrasador e rajadas de energia destrutiva.',
      },
      {
        titulo: 'Liderança Severa',
        descricao: 'Um governante durão e calculista que prioriza a sobrevivência e o poder da sua corte a todo o custo.',
      },
      {
        titulo: 'Dinastia Vanserra',
        descricao: 'Cabeça de uma das famílias mais influentes e complexas de todo o continente de Prythian.',
      },
    ],
    alturaImgTablet: '120%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
   {
    id: 'kallias',
    nome: 'KALLIAS',
    apelidoMarcante: '✦ Grão-Senhor da Corte Invernal • O Soberano do Gelo ✦',
    corteLocal: 'Corte Invernal • O Palácio de Cristal e Neve',
    biografia: 'O nobre e protetor Grão-Senhor da Corte Invernal. Com o domínio absoluto sobre o gelo, as nevascas e o frio cortante, Kallias governa com honra inabalável e lealdade profunda ao seu povo e à sua família.',
    corPrimaria: '#38bdf8', // Azul claro glacial
    corSecundaria: '#bae6fd', // Azul gelo luminoso / Branco neve
    fundoImagem: fundoKallias,
    brilhoAura: 'radial-gradient(circle, rgba(56, 189, 248, 0.9) 0%, rgba(186, 230, 253, 0.5) 45%, transparent 75%)',
    imagemPng: '/assets/KalliasGrãoSenhor.png',
    alturaImg: '132%',
    posicaoBottom: '-70px',
    topTitulo: '-70px',
    escalaPainelTablet: 0.71,
    descerPainelTablet: 0,
    tipoEfeito: 'neve_kallias', // Efeito exclusivo de flocos de neve caindo!
    referencias: [
      {
        titulo: 'Magia Glacial & Nevascas',
        descricao: 'Controle supremo sobre o gelo, tempestades de neve e temperaturas abaixo de zero.',
      },
      {
        titulo: 'Escudo de Cristal',
        descricao: 'Capacidade de erguer barreiras impenetráveis de gelo puro para defender os seus aliados.',
      },
      {
        titulo: 'Honra Inabalável',
        descricao: 'Um líder justo, resiliente e profundamente devoto à proteção das terras invernais.',
      },
    ],
    alturaImgTablet: '115%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },
 {
    id: 'amarantha',
    nome: 'AMARANTHA',
    apelidoMarcante: '✦ A Rainha Tirana • Grã-Rainha de Sob a Montanha ✦',
    corteLocal: 'Sob a Montanha• Trono Escarlate',
    biografia: 'Uma criatura de crueldade requintada e poder implacável que subjugou as Sete Cortes e manteve Prythian sob um julgo de terror. Com seu reinado sádico com jogos pertubadores e terror psicológico, Amarantha personifica a tirania e a astúcia mais sombria.',
    corPrimaria: '#ef4444', 
    corSecundaria: '#b91c1c', 
    fundoImagem: fundoAmarantha,
    brilhoAura: 'radial-gradient(circle, rgba(239, 68, 68, 0.85) 0%, rgba(185, 28, 28, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/AmaranthaGrãRainha.png', 
    // TAMANHO IDEAL PARA A AMARANTHA (NÃO FICA GIGANTE NEM CORTADA)
    alturaImg: '130%',       // <--- Reduzimos para ela ficar com o tamanho perfeito
    posicaoBottom: '-60px',   // <--- Alinhada ao fundo
    topTitulo: '-75px',
    escalaPainelTablet: 0.75,
    descerPainelTablet: 0,       // <--- Posição do nome no topo
    referencias: [
      {
        titulo: 'Coroa de Rubis & Sádica Magia',
        descricao: 'Um poder ancestral corrompido pela ânsia de controlo, capaz de dobrar vontades, lançar maldições e manipular a magia dos Grão-Senhores.',
      },
      {
        titulo: 'Tirana de Under-the-Mountain',
        descricao: 'O império subterrâneo onde governou através do medo, forçando Feyre a superar provas mortais para salvar aquele quem amava e Prythian de seus laços de terror.',
      },
      {
        titulo: 'Astúcia Implacável',
        descricao: 'Uma mente brilhante e manipuladora que transformou a política de Prythian num jogo mortal de show de horror e de sobrevivência.',
      },
    ],
    alturaImgTablet: '117%',
    moverXImgTablet: '',
    posicaoBottomTablet: '-15px',
    topTituloTablet: '-50px',
  },  
  {
    id: 'stryga',
    nome: 'STRYGA',
    apelidoMarcante: '✦ A Tecelã • A Anciã da Morte e do Sangue ✦',
    corteLocal: 'Meio • Terras Ancestrais',
    biografia: 'Uma das irmãs de sangue e morte mais antigas e temidas de todo o mundo. A Stryga possui uma força primordial insaciável e manipula magias ancestrais ligadas ao ciclo da vida, do sangue e ao destino dos mundos.',
    corPrimaria: '#eab308', // Dourado solar intenso
    corSecundaria: '#facc15', // Tom dourado brilhante
    fundoImagem: '/assets/FlorestadaTecelã.jpg', // <--- O fundo da floresta mística e iluminada
    // AURA DE LUZ DOURADA PURA E ENVOLVENTE
    brilhoAura: 'radial-gradient(circle, rgba(234, 179, 8, 0.85) 0%, rgba(202, 138, 4, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Stryga.png', // <--- O retrato da Stryga
    alturaImg: '135%',       // Altura generosa para destacar o retrato imponente
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-60px',
    tipoEfeito: 'polen',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,     // <--- Reutiliza as partículas mágicas (que combinam com os pontos de luz da floresta)
    referencias: [
      {
        titulo: 'Magia de Fios e Sangue',
        descricao: 'A habilidade primordial de tecer e manipular a energia vital, feitiços de sangue e correntes de poder ancestral.',
      },
      {
        titulo: 'Força Primordial Milenar',
        descricao: 'Uma das entidades mais antigas do cosmos, possuindo uma resistência e poder físico devastadores.',
      },
      {
        titulo: 'Confinada no Meio',
        descricao: 'Guardadora de segredos esquecidos pelo tempo e de uma sabedoria letal que antecede a própria história das cortes.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '125%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'ianthe',
    nome: 'IANTHE',
    apelidoMarcante: '✦ A Alta Sacerdotisa • Tecelã de Alianças e Segredos ✦',
    corteLocal: 'Corte Primaveril • Templo & Santuário Arcano',
    biografia: 'A ambiciosa Alta Sacerdotisa da Corte Primaveril. Com um verniz de devoção religiosa e laços profundos com a magia antiga, Ianthe manipula as sombras da política feérica e os destinos de Prythian em busca de poder e influência.',
    corPrimaria: '#38bdf8', // Azul cristalino místico
    corSecundaria: '#818cf8', // Tom etéreo a condizar com a cúpula estelar
    fundoImagem: '/assets/FundoIanthe.png', // <--- O fundo da cúpula estelar
    // AURA DE LUZ AZULADA MÍSTICA E PROFUNDA
    brilhoAura: 'radial-gradient(circle, rgba(56, 189, 248, 0.85) 0%, rgba(14, 165, 233, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Ianthe.png', // <--- O retrato da Ianthe
    alturaImg: '135%',       // Altura generosa para destacar o retrato
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-30px',
    tipoEfeito: 'estrelas_rhys',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0, // <--- Estrelas mágicas a cintilar pela tela
    referencias: [
      {
        titulo: 'Alta Sacerdotisa Arcana',
        descricao: 'Domínio sobre rituais ancestrais, bênçãos sagradas e manipulação de energias místicas profundas.',
      },
      {
        titulo: 'Manipulação Política',
        descricao: 'Uma mente astuta que tece alianças perigosas e manipula os acordos entre os Grão-Senhores.',
      },
      {
        titulo: 'Conexão com o Templo',
        descricao: 'Guardiã dos santuários e dos segredos litúrgicos que moldam a fé e a estrutura da Corte Primaveril.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '115%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
 
  {
    id: 'dagdanebraghannag',
    nome: 'DAGDAN & BRANNAGH',
    apelidoMarcante: '✦ Os Gémeos de Hybern • Guerreiros Ancestrais ✦',
    corteLocal: 'Hybern • Terras do Norte e Domínio Sombrio',
    biografia: 'Os temidos irmãos gémeos de Hybern, conhecidos pela sua força brutal, astúcia letal e lealdade cega ao Rei de Hybern. Mestres em combate implacável e portadores de magias ancestrais escuras, representam uma das ameaças mais formidáveis nas guerras de Prythian.',
    corPrimaria: '#38bdf8', // Azul prateado lunar
    corSecundaria: '#93c5fd', // Tom estelar suave
    fundoImagem: '/assets/FundodosgemeosdeHybern.png', // <--- O fundo do lago sob o luar
    // AURA DE LUZ DE LUAR PRATEADA E ENVOLVENTE
    brilhoAura: 'radial-gradient(circle, rgba(56, 189, 248, 0.85) 0%, rgba(30, 64, 175, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Dagdan e Braghannag.png', // <--- O retrato dos gémeos
    alturaImg: '135%',       // Altura generosa para destacar o retrato imponente
    posicaoBottom: '-70px',  // Alinhado perfeitamente ao fundo
    topTitulo: '-30px',
    escalaPainelTablet: 0.68,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // <--- Estrelas e partículas mágicas a cintilar pela tela
    referencias: [
      {
        titulo: 'Força Dupla em Combate',
        descricao: 'Uma sinergia letal de ataques coordenados e força física devastadora no campo de batalha.',
      },
      {
        titulo: 'Magia Sombria de Hybern',
        descricao: 'Domínio sobre feitiços ancestrais de subjugação, ilusões e energia das trevas.',
      },
      {
        titulo: 'Generais Implacáveis',
        descricao: 'Comandantes ferozes que lideram as tropas inimigas com crueldade e precisão tática.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '110%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
 {
    id: 'entalhador',
    nome: 'ENTALHADOR',
    apelidoMarcante: '✦ O Deus Esquecido • Guardião dos Segredos ✦',
    corteLocal: 'A Prisão • As Profundezas Ancestrais',
    biografia: 'Entidade milenar aprisionada nas entranhas da Prisão, assumindo uma aparência para quem o vê.',
    corPrimaria: '#a855f7',
    corSecundaria: '#d8b4fe',
    fundoImagem: '/assets/FundoEntalhador.png',
    brilhoAura: 'radial-gradient(circle, rgba(168, 85, 247, 0.85) 0%, rgba(126, 34, 206, 0.45) 45%, transparent 75%)',
    imagemPng: '/assets/Entalhador.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-50px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys',
    referencias: [
      { titulo: 'Olhar da Verdade Oculta', descricao: 'Seus olhos violeta enxergam através de qualquer ilusão.' },
      { titulo: 'Escultor de Ossos', descricao: 'Entalha ossos antigos tecendo profecias e maldições.' },
      { titulo: 'Presença Enigmática', descricao: 'Ser mais antigo que as próprias Cortes de Prythian.' },
    ],
     alturaImgTablet: '118%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'suriel',
    nome: 'SURIEL',
    apelidoMarcante: '✦ O Sábio das Sombras • Guardião de Verdades ✦',
    corteLocal: 'Prythian • Os Caminhos Ocultos e Pântanos',
    biografia: 'Uma entidade ancestral envolta em mantos escuros que conhece todos os segredos, passados e futuros de Prythian. Embora a sua aparência aterrorize, o Suriel partilha verdades inestimáveis com aqueles que o tratam com respeito — e com quem lhe oferece capas novas ou uma isca certa.',
    corPrimaria: '#94a3b8', // Prateado lunar / Cinza místico
    corSecundaria: '#e2e8f0', // Branco luar brilhante
    fundoImagem: fundoSuriel,
    brilhoAura: 'radial-gradient(circle, rgba(148, 163, 184, 0.85) 0%, rgba(56, 189, 248, 0.35) 45%, transparent 75%)',
    imagemPng: '/assets/Surieloconselheiro.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-70px',
    escalaPainelTablet: 0.73,
    descerPainelTablet: 0,
    tipoEfeito: 'estrelas_rhys', // Partículas e estrelas prateadas que combinam com a noite e o luar
    referencias: [
      {
        titulo: 'O Sabe-Tudo Ancestral',
        descricao: 'Detém o conhecimento absoluto de segredos que ninguém mais consegue descobrir em todo o continente.',
      },
      {
        titulo: 'Afeição',
        descricao: 'Surpreendentemente, aprecia capas novas e segredos antigos.',
      },
      {
        titulo: 'Protetor de Enigmas',
        descricao: 'Aparece nas sombras para guiar aqueles que o procuram com coragem e astúcia.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '115%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
  {
    id: 'reidehybern',
    nome: 'REI DE HYBERN',
    apelidoMarcante: '✦ O Tirano de Hybern • Mestre do Caldeirão ✦',
    corteLocal: 'Hybern • A Fortaleza Sombria & O Trono de Sangue',
    biografia: 'O cruel e manipulador governante de Hybern que arquitetou a guerra contra as Cortes de Prythian. Com o poder ancestral do Caldeirão nas suas mãos e exércitos imensos de feéricos e humanos sob o seu comando, ele busca quebrar a Muralha e subjugar todo o continente.',
    corPrimaria: '#10b981', // Verde esmeralda claro / Luz mística do Caldeirão
    corSecundaria: '#6ee7b7', // Verde claro luminoso
    fundoImagem: fundoReideHybern,
    brilhoAura: 'radial-gradient(circle, rgba(16, 185, 129, 0.85) 0%, rgba(110, 231, 183, 0.4) 45%, transparent 75%)',
    imagemPng: '/assets/ReiDeHybern.png',
    alturaImg: '135%',
    posicaoBottom: '-70px',
    topTitulo: '-60px',
    escalaPainelTablet: 0.74,
    descerPainelTablet: 0,
    tipoEfeito: 'polen', // Reutilizamos partículas mágicas a lembrar a energia e fumaça do Caldeirão
    referencias: [
      {
        titulo: 'Domínio do Caldeirão',
        descricao: 'Capacidade de corromper e manipular a magia primordial da criação para quebrar a Muralha.',
      },
      {
        titulo: 'Tirano Implacável',
        descricao: 'Um estrategista sádico que comanda exércitos brutais com crueldade e astúcia absoluta.',
      },
      {
        titulo: 'Magia Sombria Ancestral',
        descricao: 'Poderes arcanos devastadores capazes de subjugar mentes e destruir reinos inteiros.',
      },
    ],
    // --- ajustes de tablet que faltavam (valores iguais aos que já eram usados) ---
    alturaImgTablet: '115%',
    posicaoBottomTablet: '-15px',
    descerImgTablet: 0,
    topTituloTablet: '-50px',
  },
];

const particulasPrateadas = Array.from({ length: 65 }).map((_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 4.5 + 1.5,
  duration: Math.random() * 2.5 + 1,
  delay: Math.random() * 2,
}));

// NUVENS DE PÓLEN MÁGICO PARA O TAMLIN
const particulasPolen = Array.from({ length: 50 }).map((_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 6 + 2.5,
  duration: Math.random() * 3 + 1.5,
  delay: Math.random() * 2,
  cor: i % 3 === 0 ? '#fde047' : i % 2 === 0 ? '#86efac' : '#ffffff',
}));
// ESTRELAS MÁGICAS BRILHANTES PARA O RHYSAND
const estrelasRhys = Array.from({ length: 60 }).map((_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 5 + 2,
  duration: Math.random() * 2 + 1,
  delay: Math.random() * 2,
  cor: i % 3 === 0 ? '#c084fc' : i % 2 === 0 ? '#38bdf8' : '#ffffff',
}));
const flocosNeveKallias = Array.from({ length: 70 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 5 + 2.5,
  duration: Math.random() * 4 + 3, // Queda suave e contínua
  delay: Math.random() * 4,
  drift: Math.random() * 30 - 15, // Leve balanço horizontal com o vento
}));
// PARTÍCULAS DE BRASAS / FAGULHAS DE FOGO PARA O CASSIAN
const fagulhasCassian = Array.from({ length: 45 }).map((_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 5 + 2,
  duration: Math.random() * 2 + 1,
  delay: Math.random() * 2,
  cor: i % 2 === 0 ? '#f97316' : '#fbbf24',
}));

const tituloSecao = (cor) => ({
  margin: '0 0 12px 0',
  fontFamily: "'Cinzel', serif",
  fontSize: '16px',
  fontWeight: 700,
  letterSpacing: '3px',
  textTransform: 'uppercase',
  color: cor,
});

const paragrafoBio = {
  margin: '0 0 16px 0',
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: '21px',
  lineHeight: 1.6,
  fontWeight: 600,
  color: '#ffffff',
  textShadow: '0 1px 3px rgba(0,0,0,0.7)',
};

export function PersonagensPrythian({ onNavigate }) {
  const [personagemAtivo, setPersonagemAtivo] = useState(null);
  const scrollRef = useRef(null);
  const [hoverId, setHoverId] = useState(null); // painel sob o rato na tela dividida
  const [saberMaisId, setSaberMaisId] = useState(null); // id do personagem cuja página "Saber mais" está aberta
  const ehTablet = useMediaQuery(
  '(max-width: 1180px) or ((max-width: 1366px) and (max-height: 900px))');
  const textoSaberMais = personagemAtivo
    ? SABER_MAIS[personagemAtivo.id] || { resumo: personagemAtivo.biografia, destaque: '' }
    : null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at 50% 25%, #160c2e 0%, #070312 60%, #020105 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#f3e8ff',
        fontFamily: "'Cormorant Garamond', serif",
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: '24px 56px 0px 56px',
      }}
    >
      {/* PARTÍCULAS MÁGICAS NO MENU PRINCIPAL */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        {particulasPrateadas.slice(0, 45).map((p) => (
          <motion.div
            key={p.id}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.4, 0.7] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: '#e0f2fe',
              boxShadow: '0 0 12px #7dd3fc, 0 0 20px #ffffff',
            }}
          />
        ))}
      </div>

      {/* MENU SUPERIOR */}
      <header style={{ position: 'relative', zIndex: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => onNavigate?.('welcome')}>
        </div>

        <nav style={{ display: 'flex', gap: '42px', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(216, 180, 254, 0.8)', fontFamily: "'Cinzel', serif", fontWeight: '600' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('cortes')}>Cortes</span>
          <span style={{ cursor: 'pointer', color: '#ffffff', borderBottom: '1px solid #c084fc', paddingBottom: '2px' }}>
            Personagens
          </span>
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate?.('universo')}>Universo</span>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <span onClick={() => onNavigate?.('welcome')} style={{ fontSize: '13px', letterSpacing: '2px', color: 'rgba(216, 180, 254, 0.85)', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', fontWeight: '600' }}>
            Início
          </span>
        </div>
      </header>

      {/* SEÇÃO CENTRAL: TELA DIVIDIDA (ESTILO TESOUROS NEFASTOS) */}
      <main
        style={{
          position: 'relative',
          zIndex: 25,
          flex: 1,
          minHeight: 0,
          width: 'calc(100% + 112px)',
          margin: '12px -56px 0 -56px',
          boxSizing: 'border-box',
          borderTop: '1px solid rgba(196, 181, 253, 0.18)',
        }}
      >
        <div
          ref={scrollRef}
          onWheel={(e) => {
            // roda do rato na vertical passa a rolar na horizontal
            if (scrollRef.current && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              scrollRef.current.scrollLeft += e.deltaY;
            }
          }}
          style={{
            display: 'flex',
            height: '100%',
            overflowX: 'auto',
            overflowY: 'hidden',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {personagensData.map((p) => {
            const hover = hoverId === p.id;
            return (
              <div
                key={p.id}
                onMouseEnter={() => setHoverId(p.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => setPersonagemAtivo(p)}
                style={{
                  position: 'relative',
                  flex: '0 0 auto',
                  width: hover ? '380px' : '200px',
                  height: '100%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  borderRight: '1px solid rgba(196, 181, 253, 0.18)',
                  transition: 'width 0.5s ease',
                }}
              >
                {/* FUNDO DO PERSONAGEM, BORRADO (dá a ideia de profundidade 3D) */}
                <img
                  src={p.fundoImagem}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    filter: `blur(${hover ? 5 : 9}px) saturate(1.2) brightness(${hover ? 0.95 : 0.65})`,
                    transform: 'scale(1.2)',
                    transition: 'filter 0.5s ease',
                    pointerEvents: 'none',
                  }}
                />

                {/* VÉU DE COR DO PERSONAGEM */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at 50% 55%, ${p.corPrimaria}${hover ? '55' : '33'} 0%, transparent 70%), linear-gradient(180deg, rgba(3, 1, 8, 0.15) 0%, rgba(3, 1, 8, 0.55) 100%)`,
                    transition: 'background 0.5s ease',
                    pointerEvents: 'none',
                  }}
                />

                {/* AURA PULSANTE ATRÁS DO PERSONAGEM */}
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: hover ? [0.6, 0.95, 0.6] : [0.3, 0.55, 0.3] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: '300px',
                    height: '300px',
                    marginLeft: '-150px',
                    marginTop: '-150px',
                    borderRadius: '50%',
                    background: p.brilhoAura,
                    filter: 'blur(55px)',
                    pointerEvents: 'none',
                  }}
                />

                {/* PERSONAGEM CENTRALIZADO, ASSENTE NO CHÃO DO PAINEL */}
                <img
                  src={p.imagemPng}
                  alt={p.nome}
                  style={{
                    position: 'relative',
                    display: 'block',
                    // No Windows mantém o seu cálculo original; no tablet usa uma escala contida para o nome aparecer bem
                    height: ehTablet
                    ? `${(hover ? 150 : 130) * (p.escalaPainelTablet ?? 1)}%`
                    : `${(hover ? 98 : 90) * (p.escalaPainel || 1)}%`,
                    maxHeight: ehTablet ? 'none' : 'none',
                    maxWidth: ehTablet ? 'none' : 'none',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    transform: `translateY(${ehTablet ? (p.descerPainelTablet ?? p.descerPainel ?? 0) : (p.descerPainel || 0)}%)`,
                    filter: `drop-shadow(0 0 ${hover ? 28 : 16}px ${p.corPrimaria}aa)`,
                    transition: 'height 0.5s ease, filter 0.5s ease',
                    userSelect: 'none',
                    pointerEvents: 'none',
                  }}
                />

                {/* NOME POR CIMA DA IMAGEM */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 10,
                    padding: ehTablet ? '32px 8px 14px' : '60px 12px 26px',
                    textAlign: 'center',
                    background: ehTablet
                    ? 'linear-gradient(to top, rgba(3, 1, 8, 0.96) 0%, rgba(3, 1, 8, 0.72) 55%, transparent 100%)'
                    : 'linear-gradient(to top, rgba(3, 1, 8, 0.92) 0%, rgba(3, 1, 8, 0.55) 50%, transparent 100%)',                    
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontWeight: 700,
                      fontSize: ehTablet ? '13px' : '17px',
                      letterSpacing: ehTablet ? '1.5px' : '3px',
                      color: '#ffffff',
                      textShadow: `0 0 20px ${p.corPrimaria}, 0 2px 10px #000`,
                    }}
                  >
                    {p.nome.split(' ')[0]}
                  </div>
                  <div
                    style={{
                      marginTop: '6px',
                      fontFamily: "'Cinzel', serif",
                      fontSize: '12px',
                      letterSpacing: '2px',
                      color: p.corSecundaria,
                      opacity: ehTablet || hover ? 1 : 0,
                      transition: 'opacity 0.4s ease',
                    }}
                  >
                    REVELAR ▸
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SETAS PARA ROLAR A LISTA */}
        {[
          { lado: 'left', delta: -600, simbolo: '◀' },
          { lado: 'right', delta: 600, simbolo: '▶' },
        ].map(({ lado, delta, simbolo }) => (
          <motion.button
            key={lado}
            whileHover={{ scale: 1.15, boxShadow: '0 0 25px #c084fc' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (scrollRef.current) scrollRef.current.scrollBy({ left: delta, behavior: 'smooth' });
            }}
            style={{
              position: 'absolute',
              [lado]: '18px',
              top: '50%',
              marginTop: '-25px',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(192, 132, 252, 0.45) 0%, rgba(15, 23, 42, 0.9) 80%)',
              border: '2px solid #c084fc',
              color: '#ffffff',
              fontSize: '18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(192, 132, 252, 0.6), inset 0 0 10px rgba(192, 132, 252, 0.5)',
              zIndex: 30,
            }}
          >
            {simbolo}
          </motion.button>
        ))}
      </main>
  

      {/* RODAPÉ */}
      <footer style={{ position: 'relative', zIndex: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingBottom: '8px' }}>
        <div style={{ fontSize: '12px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(216, 180, 254, 0.6)' }}>
          ARQUIVOS DE PRYTHIAN
        </div>
      </footer>

      {/* MODAL / TELA FLUTUANTE */}
      <AnimatePresence>
        {personagemAtivo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px 56px 0px 56px',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            {/* IMAGEM 3D DE FUNDO DO PERSONAGEM */}
            <img
              src={personagemAtivo.fundoImagem}
              alt="Fundo Cenário"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                objectFit: 'cover',
                objectPosition: 'center',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />

            {/* VÉU CLARO E DOURADO PARA DEIXAR O FUNDO MAIS LUMINOSO */}
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 
                personagemAtivo.id === 'tamlin'
                    ? 'linear-gradient(to bottom, rgba(20, 30, 10, 0.15), rgba(10, 15, 5, 0.35))'
                    : personagemAtivo.id === 'elain'
                    ? 'linear-gradient(to bottom, rgba(40, 10, 25, 0.2), rgba(20, 5, 15, 0.4))'
                    : personagemAtivo.id === 'cassian'
                    ? 'linear-gradient(to bottom, rgba(30, 15, 5, 0.15), rgba(15, 8, 2, 0.35))'
                    : personagemAtivo.id === 'dagdanebraghannag'
                    ? 'linear-gradient(to bottom, rgba(15, 25, 45, 0.15), rgba(5, 10, 25, 0.35))'
                    : personagemAtivo.id === 'azriel'
                    ? 'linear-gradient(to bottom, rgba(10, 20, 35, 0.15), rgba(5, 10, 20, 0.35))'
                    : personagemAtivo.id === 'nualaecreweedin'
                    ? 'linear-gradient(to bottom, rgba(25, 10, 40, 0.15), rgba(12, 4, 20, 0.35))'
                    : personagemAtivo.id === 'stryga'
                    ? 'linear-gradient(to bottom, rgba(30, 25, 10, 0.15), rgba(15, 12, 4, 0.35))'
                    : personagemAtivo.id === 'eris'
                    ? 'linear-gradient(to bottom, rgba(45, 15, 5, 0.15), rgba(20, 6, 2, 0.35))'
                    : personagemAtivo.id === 'amren'
                    ? 'linear-gradient(to bottom, rgba(25, 10, 40, 0.15), rgba(10, 4, 20, 0.35))'
                    : personagemAtivo.id === 'thesan'
                    ? 'linear-gradient(to bottom, rgba(40, 30, 10, 0.15), rgba(20, 15, 2, 0.35))'
                    : personagemAtivo.id === 'morringa'
                    ? 'linear-gradient(to bottom, rgba(35, 20, 5, 0.15), rgba(18, 10, 2, 0.35))'
                    : personagemAtivo.id === 'emerie' || personagemAtivo.id === 'gwyn' || personagemAtivo.id === 'lucien'
                    ? 'linear-gradient(to bottom, rgba(40, 20, 5, 0.15), rgba(20, 10, 2, 0.35))'
                    : personagemAtivo.id === 'ianthe'
                    ? 'linear-gradient(to bottom, rgba(10, 25, 40, 0.15), rgba(4, 10, 20, 0.35))'
                    : personagemAtivo.id === 'beron'
                    ? 'linear-gradient(to bottom, rgba(40, 20, 5, 0.15), rgba(20, 10, 2, 0.35))'
                    : personagemAtivo.id === 'entalhador'
                    ? 'linear-gradient(to bottom, rgba(25, 10, 45, 0.15), rgba(10, 4, 20, 0.35))'
                    : personagemAtivo.id === 'tarquin'
                    ? 'linear-gradient(to bottom, rgba(5, 25, 40, 0.15), rgba(2, 10, 20, 0.35))'
                    : personagemAtivo.id === 'helion'
                    ? 'linear-gradient(to bottom, rgba(50, 35, 5, 0.15), rgba(25, 15, 2, 0.35))'
                    : personagemAtivo.id === 'feyre'
                    ? 'linear-gradient(to bottom, rgba(15, 20, 35, 0.15), rgba(5, 8, 20, 0.35))'
                    : personagemAtivo.id === 'nestha'
                    ? 'linear-gradient(to bottom, rgba(10, 20, 35, 0.25), rgba(5, 10, 20, 0.45))'
                    : personagemAtivo.id === 'kallias'
                    ? 'linear-gradient(to bottom, rgba(10, 30, 50, 0.15), rgba(4, 12, 25, 0.35))'
                    : personagemAtivo.id === 'suriel'
                    ? 'linear-gradient(to bottom, rgba(10, 15, 30, 0.25), rgba(4, 8, 18, 0.45))'
                    : personagemAtivo.id === 'reidehybern'
                    ? 'linear-gradient(to bottom, rgba(10, 35, 25, 0.2), rgba(4, 15, 10, 0.4))`'
                    : personagemAtivo.id === 'amarantha'
                    ? 'linear-gradient(to bottom, rgba(25, 5, 10, 0.25), rgba(15, 2, 6, 0.45))'
                    : personagemAtivo.id === 'rhysand'
                    ? 'linear-gradient(to bottom, rgba(15, 10, 30, 0.15), rgba(5, 5, 15, 0.35))'
                    : 'linear-gradient(to bottom, rgba(10, 2, 8, 0.3), rgba(5, 1, 4, 0.5))', // <--- Valor por defeito essencial aqui no fim!
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />
            
            {/* PARTÍCULAS DE LUZ CINTILANTES */}
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
              {personagemAtivo.tipoEfeito === 'estrelas_rhys'
                ? estrelasRhys.map((s) => (
                    <motion.div
                      key={`modal-estrela-${s.id}`}
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.7, 1.6, 0.7],
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: s.duration,
                        repeat: Infinity,
                        delay: s.delay,
                        ease: 'easeInOut',
                      }}
                      style={{
                        position: 'absolute',
                        top: s.top,
                        left: s.left,
                        width: `${s.size}px`,
                        height: `${s.size}px`,
                        borderRadius: '50%',
                        backgroundColor: s.cor,
                        boxShadow: `0 0 ${s.size * 5}px ${s.cor}, 0 0 ${s.size * 10}px #38bdf8`,
                      }}
                    />
                  ))
              : personagemAtivo.tipoEfeito === 'fagulhas_cassian'
                ? fagulhasCassian.map((f) => (
                    <motion.div
                      key={`modal-fagulha-${f.id}`}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 1, 0.3],
                        scale: [0.7, 1.4, 0.7],
                      }}
                      transition={{
                        duration: f.duration,
                        repeat: Infinity,
                        delay: f.delay,
                        ease: 'easeInOut',
                      }}
                      style={{
                        position: 'absolute',
                        top: f.top,
                        left: f.left,
                        width: `${f.size}px`,
                        height: `${f.size}px`,
                        borderRadius: '50%',
                        backgroundColor: f.cor,
                        boxShadow: `0 0 ${f.size * 4}px ${f.cor}, 0 0 ${f.size * 8}px #ea580c`,
                      }}
                    />
                  ))
              : personagemAtivo.tipoEfeito === 'polen'
                ? particulasPolen.map((p) => (
                    <motion.div
                      key={`modal-polen-${p.id}`}
                      animate={{ y: [0, -25, 0], opacity: [0.4, 1, 0.4], scale: [0.8, 1.5, 0.8] }}
                      transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
                      style={{
                        position: 'absolute',
                        top: p.top,
                        left: p.left,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        borderRadius: '50%',
                        backgroundColor: p.cor,
                        boxShadow: `0 0 ${p.size * 4}px ${p.cor}, 0 0 ${p.size * 8}px #10b981`,
                      }}
                    />
                  ))    
              : particulasPrateadas.map((p) => (
                <motion.div
                  key={`modal-${p.id}`}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.6, 1.5, 0.6],
                    y: [0, -15, 0],
                  }}
                  transition={{
                    duration: p.duration * 1.2,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: 'easeInOut',
                  }}
                  style={{
                    position: 'absolute',
                    top: p.top,
                    left: p.left,
                    width: `${p.size * 1.2}px`,
                    height: `${p.size * 1.2}px`,
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    boxShadow: `0 0 14px ${personagemAtivo.corPrimaria}, 0 0 25px #ffffff, 0 0 35px ${personagemAtivo.corSecundaria}`,
                  }}
                />
              ))}
            </div>

            {/* BOTÃO DE FECHAR O MODAL */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', zIndex: 40 }}>
              <button
                onClick={() => setPersonagemAtivo(null)}
                style={{
                  background: 'rgba(10, 15, 30, 0.65)',
                  border: `1px solid ${personagemAtivo.corPrimaria}`,
                  color: '#ffffff',
                  padding: '8px 18px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontFamily: "'Cinzel', serif",
                  letterSpacing: '2px',
                  fontSize: '13px',
                  boxShadow: `0 0 20px ${personagemAtivo.corPrimaria}66`,
                  backdropFilter: 'blur(8px)',
                }}
              >
                ✕ FECHAR
              </button>
            </div>

            {/* CONTEÚDO DO MODAL (3 COLUNAS) */}
            <div style={{ position: 'relative', zIndex: 30, flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginTop: '5px' }}>
              
              {/* COLUNA ESQUERDA: HISTÓRIA */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                style={{ 
                  width: '420px',
                  maxWidth: '30vw',
                  maxHeight: '76vh',
                  overflowY: 'auto',
                  boxSizing: 'border-box',
                  zIndex: 15, 
                  background: 'rgba(15, 3, 10, 0.75)',
                  padding: '26px 28px',
                  borderRadius: '14px',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${personagemAtivo.corPrimaria}44`,
                  boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
                }}
              >
                <div style={{ fontSize: '14px', letterSpacing: '3px', color: personagemAtivo.corPrimaria, fontFamily: "'Cinzel', serif", marginBottom: '10px', fontWeight: '700' }}>
                  CARACTER SELECIONADO
                </div>
                <h2 style={{ fontSize: '34px', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", margin: '0 0 16px 0', color: '#ffffff', letterSpacing: '2px', textShadow: `0 0 25px ${personagemAtivo.corPrimaria}88`, lineHeight: '1.2' }}>
                  {personagemAtivo.corteLocal}
                </h2>
                <p style={{ fontSize: '20px', lineHeight: '1.6', fontWeight: 600, color: '#ffffff', textShadow: '0 1px 3px rgba(0, 0, 0, 0.7)', marginBottom: '18px', fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  {personagemAtivo.biografia}
                </p>
                <div style={{ display: 'inline-block', fontSize: '14px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: personagemAtivo.corPrimaria, borderBottom: `1px solid ${personagemAtivo.corPrimaria}`, paddingBottom: '3px', fontFamily: "'Cinzel', serif" }}>
                  ✦ Poder Primordial ✦ 
                </div>
              </motion.div>

             {/* COLUNA CENTRAL COM BLOQUEIO RÍGIDO DE LAYOUT */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                style={{
                  position: 'relative',
                  width: '460px',
                  height: '82vh', // Altura controlada para fixar o layout
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  zIndex: 10,
                  overflow: 'visible',
                }}
              >
                {/* NOME E APELIDO NO TOPO */}
                <div
                  style={{
                    position: 'absolute',
                    top: ehTablet
                    ? personagemAtivo.topTituloTablet
                    : (personagemAtivo.topTitulo || '5px'),
                    textAlign: 'center',
                    zIndex: 25,
                    width: '100%',
                  }}
                >
                  <h1
                    style={{
                      margin: 0,
                      fontSize: '34px',
                      fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
                      fontWeight: '700',
                      letterSpacing: '4px',
                      color: '#ffffff',
                      textShadow: `0 2px 20px rgba(0,0,0,0.95), 0 0 40px ${personagemAtivo.corPrimaria}`,
                    }}
                  >
                    {personagemAtivo.nome}
                  </h1>

                  <motion.div
                    animate={{ opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      marginTop: '6px',
                      fontSize: '14px',
                      fontFamily: "'Cinzel', serif",
                      fontWeight: '700',
                      letterSpacing: '2px',
                      color: '#ffffff',
                      textShadow: `0 0 10px #ffffff, 0 0 25px ${personagemAtivo.corPrimaria}, 0 0 45px ${personagemAtivo.corSecundaria}`,
                    }}
                  >
                    {personagemAtivo.apelidoMarcante}
                  </motion.div>
                </div>

                {/* AURA DE LUZ ÉTÉREA */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.65, 0.9, 0.65],
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    bottom: '8%',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: personagemAtivo.brilhoAura,
                    filter: 'blur(65px)',
                    zIndex: 3,
                    pointerEvents: 'none',
                  }}
                />

                {/* PODER DO PERSONAGEM (SE HOUVER) */}
                {personagemAtivo.imagemPoder && (
                  <motion.img
                    src={personagemAtivo.imagemPoder}
                    alt="Poder do Personagem"
                    animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      bottom: '-110px',
                      width: '550px',
                      height: 'auto',
                      objectFit: 'contain',
                      zIndex: 4,
                      mixBlendMode: 'screen',
                      filter: `drop-shadow(0 0 50px ${personagemAtivo.corPrimaria})`,
                      pointerEvents: 'none',
                    }}
                  />
                )}

                {/* CONTROTADOR DA IMAGEM COM MAX-HEIGHT RIGIDO PARA IMPEDIR QUE CRESÇA DEMAIS */}
                <div
                  style={{
                    position: 'relative',
                    height: ehTablet
                      ? (personagemAtivo.alturaCaixaTablet ?? '74vh')
                      : (personagemAtivo.alturaCaixa ?? '72vh'), // área da imagem (ajustável por personagem)
                    maxWidth: ehTablet ? '100%' : 'none',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    zIndex: 5,
                  }}
                >
                  <img
    src={personagemAtivo.imagemPng}
    alt={personagemAtivo.nome}
    style={{
      height: ehTablet
        ? personagemAtivo.alturaImgTablet
        : personagemAtivo.alturaImg,
      maxHeight: personagemAtivo.alturaMaxImg ?? '1350px',
      width: 'auto',
      objectFit: 'contain',
      objectPosition: 'bottom center',
      position: 'relative',
      bottom: ehTablet
        ? personagemAtivo.posicaoBottomTablet
        : personagemAtivo.posicaoBottom,
      transform: `translate(${ehTablet ? (personagemAtivo.moverXImgTablet ?? 0) : (personagemAtivo.moverXImg ?? 0)}px, ${ehTablet ? (personagemAtivo.descerImgTablet ?? 0) : (personagemAtivo.descerImg ?? 0)}%)`,
      filter: `drop-shadow(0 25px 45px rgba(0,0,0,0.95)) drop-shadow(0 0 35px ${personagemAtivo.corPrimaria}88)`,
    }}
  />
</div>
                  
              </motion.div>

              {/* COLUNA DIREITA: REFERÊNCIAS */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                style={{ width: '420px', maxWidth: '30vw', maxHeight: '78vh', overflowY: 'auto', boxSizing: 'border-box', padding: '4px 6px 4px 10px', display: 'flex', flexDirection: 'column', gap: '14px', zIndex: 15 }}
              >
                <motion.button
                  onClick={() => setSaberMaisId(personagemAtivo.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    flexShrink: 0,
                    alignSelf: 'flex-start',
                    marginLeft: '46px',
                    background: `linear-gradient(135deg, ${personagemAtivo.corPrimaria}44, rgba(15, 3, 10, 0.85))`,
                    border: `1.5px solid ${personagemAtivo.corPrimaria}`,
                    color: '#ffffff',
                    padding: '11px 26px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontFamily: "'Cinzel', serif",
                    fontSize: '14px',
                    fontWeight: '700',
                    letterSpacing: '3px',
                    textShadow: '0 1px 3px rgba(0, 0, 0, 0.7)',
                    boxShadow: `0 0 22px ${personagemAtivo.corPrimaria}77`,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  ✦ SABER MAIS ✦
                </motion.button>

                {personagemAtivo.referencias.map((ref, idx) => (
                  <div key={idx} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '1px',
                        borderTop: `1px dashed ${personagemAtivo.corPrimaria}`,
                        marginRight: '10px',
                        position: 'relative',
                        opacity: 0.8,
                      }}
                    >
                      <span style={{ position: 'absolute', left: '-6px', top: '-7px', fontSize: '10px', color: personagemAtivo.corPrimaria }}>
                        ◄
                      </span>
                    </div>

                    <div
                      style={{
                        flex: 1,
                        background: 'rgba(15, 3, 10, 0.8)',
                        border: `1.5px solid ${personagemAtivo.corPrimaria}77`,
                        borderRadius: '14px',
                        padding: '16px 20px',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6)',
                      }}
                    >
                      <h4 style={{ margin: '0 0 8px 0', fontSize: '17px', fontFamily: "'Cinzel', serif", color: personagemAtivo.corPrimaria, letterSpacing: '1.5px', fontWeight: '700' }}>
                        {ref.titulo}
                      </h4>
                      <p style={{ margin: 0, fontSize: '19px', lineHeight: '1.5', fontWeight: 600, color: '#ffffff', textShadow: '0 1px 3px rgba(0, 0, 0, 0.7)', fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                        {ref.descricao}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>

            </div>

            {/* RODAPÉ DO MODAL */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 40, paddingTop: '4px', paddingBottom: '8px' }}>
              <div style={{ fontSize: '12px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(216, 180, 254, 0.6)' }}>
                ARQUIVOS DE PRYTHIAN • {personagemAtivo.nome}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* PÁGINA "SABER MAIS" – BIOGRAFIA */}
<AnimatePresence>
  {personagemAtivo && saberMaisId === personagemAtivo.id && (
    <motion.div
      key={`saber-mais-${personagemAtivo.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        overflow: 'hidden',
        background: '#030108',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 5vw',
        boxSizing: 'border-box',
      }}
    >
      {/* Fundo como <img> (funciona com parênteses/acentos no nome) */}
      {personagemAtivo.fundoImagem && (
        <img
          src={personagemAtivo.fundoImagem}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(3px) saturate(1.2)',
            transform: 'scale(1.05)',
            opacity: 0.75,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Véu de cor (mais leve para a imagem aparecer) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 40%, ${personagemAtivo.corPrimaria}33 0%, transparent 65%), linear-gradient(180deg, rgba(3, 1, 8, 0.25) 0%, rgba(3, 1, 8, 0.7) 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Voltar */}
      <button
        onClick={() => setSaberMaisId(null)}
        style={{
          position: 'absolute',
          top: '28px',
          left: '40px',
          zIndex: 5,
          background: 'rgba(10, 15, 30, 0.65)',
          border: `1px solid ${personagemAtivo.corPrimaria}`,
          color: '#ffffff',
          padding: '9px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontFamily: "'Cinzel', serif",
          letterSpacing: '2px',
          fontSize: '14px',
          boxShadow: `0 0 20px ${personagemAtivo.corPrimaria}66`,
          backdropFilter: 'blur(8px)',
        }}
      >
        ◄ VOLTAR
      </button>

      {/* Cartão de biografia */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          position: 'relative',
          zIndex: 3,
          width: 'min(900px, 90vw)',
          maxHeight: '84vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
          padding: '36px 48px',
          background: 'rgba(8, 3, 18, 0.72)',
          backdropFilter: 'blur(14px)',
          border: `1.5px solid ${personagemAtivo.corPrimaria}99`,
          borderRadius: '18px',
          boxShadow: `0 20px 50px rgba(0,0,0,0.7), 0 0 40px ${personagemAtivo.corPrimaria}44`,
        }}
      >
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: '14px', fontWeight: 700, letterSpacing: '4px', color: personagemAtivo.corPrimaria, marginBottom: '10px' }}>
          ✦ BIOGRAFIA ✦
        </div>
        <h1 style={{ margin: '0 0 10px 0', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", fontSize: '40px', lineHeight: 1.15, letterSpacing: '2px', color: '#fff', textShadow: `0 0 28px ${personagemAtivo.corPrimaria}` }}>
          {personagemAtivo.nome}
        </h1>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: '14px', fontWeight: 600, letterSpacing: '1.5px', color: personagemAtivo.corSecundaria, marginBottom: '18px' }}>
          {personagemAtivo.apelidoMarcante}
        </div>
        <div style={{ height: '1px', background: `linear-gradient(90deg, ${personagemAtivo.corPrimaria}, transparent)`, marginBottom: '22px' }} />

        {/* HISTÓRIA */}
        <h3 style={tituloSecao(personagemAtivo.corPrimaria)}>História</h3>
        {(textoSaberMais.historia || [textoSaberMais.resumo]).map((par, i) => (
          <p key={i} style={paragrafoBio}>{par}</p>
        ))}

        {/* PONTOSFORTES MARCANTES */}
        {textoSaberMais.pontosfortes?.length > 0 && (
          <>
            <h3 style={tituloSecao(personagemAtivo.corPrimaria)}>Pontos Fortes</h3>
            <ul style={{ margin: '0 0 22px 0', paddingLeft: '22px' }}>
              {textoSaberMais.pontosfortes.map((ato, i) => (
                <li key={i} style={{ ...paragrafoBio, margin: '0 0 8px 0' }}>{ato}</li>
              ))}
            </ul>
          </>
        )}
         {/* ATOSMARCANTES MARCANTES */}
        {textoSaberMais.atosmarcantes?.length > 0 && (
          <>
            <h3 style={tituloSecao(personagemAtivo.corPrimaria)}>Atos Marcantes</h3>
            <ul style={{ margin: '0 0 22px 0', paddingLeft: '22px' }}>
              {textoSaberMais.atosmarcantes.map((ato, i) => (
                <li key={i} style={{ ...paragrafoBio, margin: '0 0 8px 0' }}>{ato}</li>
              ))}
            </ul>
          </>
        )}

         {/* VULNERABILIDADES */}
        <h3 style={tituloSecao(personagemAtivo.corPrimaria)}>Vulnerabilidades</h3>
        {(textoSaberMais.vulnerabilidades || [textoSaberMais.resumo]).map((par, i) => (
          <p key={i} style={paragrafoBio}>{par}</p>
        ))}

        {/* FALAS MARCANTES */}
        {(textoSaberMais.falas?.length > 0 || textoSaberMais.destaque) && (
          <>
            <h3 style={tituloSecao(personagemAtivo.corPrimaria)}>Frases Marcantes</h3>
            {(textoSaberMais.falas || [textoSaberMais.destaque]).map((fala, i) => (
              <div
                key={i}
                style={{
                  borderLeft: `3px solid ${personagemAtivo.corPrimaria}`,
                  padding: '4px 0 4px 18px',
                  marginBottom: '14px',
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: '22px',
                  fontStyle: 'italic',
                  fontWeight: 700,
                  lineHeight: 1.45,
                  color: personagemAtivo.corPrimaria,
                  textShadow: `0 0 18px ${personagemAtivo.corPrimaria}66`,
                }}
              >
                {fala}
              </div>
            ))}
          </>
        )}

        <div style={{ display: 'inline-block', marginTop: '10px', fontFamily: "'Cinzel', serif", fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: personagemAtivo.corPrimaria, border: `1px solid ${personagemAtivo.corPrimaria}88`, borderRadius: '999px', padding: '6px 16px' }}>
          {personagemAtivo.corteLocal}
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

     
    </div>
  );
}