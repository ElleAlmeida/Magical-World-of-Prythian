import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- DADOS DOS PRETENDENTES DE PRYTHIAN ---
const pretendentesDados = {
    'Rhysand': { nome: 'Rhysand', corte: 'Corte Noturna', genero: 'macho', imagem: '/assets/Rhysand.jpg', arcano: 'O Grão-Senhor da Noite', frase: '"Às estrelas que ouvem e aos sonhos que são atendidos."', motivos: 'A sua alma anseia por proteção invisível, lealdade inabalável e estratégias que transcendem as sombras. Rhysand reflete o equilíbrio perfeito entre o poder supremo e a doçura de um lar sob as estrelas.' },
    'Azriel': { nome: 'Azriel', corte: 'Corte Noturna', genero: 'macho', imagem: '/assets/Az.jpg', arcano: 'O Encantador de Sombras', frase: '"As sombras não guardam segredos de quem sabe ouvi-las."', motivos: 'Você valoriza o silêncio que protege, a paciência calculista e a força silenciosa que age onde ninguém mais ousa pisar. A sua essência e a de Azriel caminham na mesma penumbra.' },
    'Cassian': { nome: 'Cassian', corte: 'Corte Noturna', genero: 'macho', imagem: '/assets/Cassian.jpg', arcano: 'General dos Exércitos Illyrianos', frase: '"Para a morte e o triunfo e todas as coisas intensas no meio."', motivos: 'O seu coração bate ao ritmo do fogo indomável, da coragem feroz diante do perigo e da paixão sem filtros pela vida. Cassian é a lâmina e o escudo que correspondem à sua bravura.' },
    'Tamlin': { nome: 'Tamlin', corte: 'Corte Primavera', genero: 'macho', imagem: '/assets/Tam.jpg', arcano: 'Grão-Senhor da Primavera', frase: '"Proteger o que é meu é a única lei que reconheço."', motivos: 'As suas escolhas revelam uma busca profunda por refúgios seguros, jardins intocados e o impulso protetor de guardar quem ama a qualquer custo.' },
    'Lucien': { nome: 'Lucien Vanserra', corte: 'Corte Outono / Primavera', genero: 'macho', imagem: '/assets/LucienVanserra.jpg', arcano: 'O Emissário Astuto', frase: '"A astúcia sobrevive onde a força bruta falha."', motivos: 'Você navega pelas alianças e pelos desafios com inteligência, sagacidade e uma resiliência sutil capaz de sobreviver a qualquer inverno político.' },
    'Eris': { nome: 'Eris Vanserra', corte: 'Corte Outono', genero: 'macho', imagem: '/assets/Eris.jpg', arcano: 'Herdeiro da Corte Outonal', frase: '"Joga-se o jogo pelo poder em silêncio, ou perde-se tudo."', motivos: 'Há uma mente estratégica e calculadora em si, alguém que guarda segredos com unhas e dentes e compreende que o poder pertence a quem sabe esperar o momento certo.' },
    'Helion': { nome: 'Helion', corte: 'Corte Dia', genero: 'macho', imagem: '/assets/Helion.jpg', arcano: 'Grão-Senhor do Dia', frase: '"O sol brilha mais forte para aqueles que sabem usá-lo."', motivos: 'A sua energia transborda luz, amor pela beleza, conhecimento ancestral e uma presença magnética que ilumina qualquer salão.' },
    'Tarquin': { nome: 'Tarquin', corte: 'Corte Verão', genero: 'macho', imagem: '/assets/Tarquin.jpg', arcano: 'Grão-Senhor do Verão', frase: '"Justiça e liberdade navegam nas mesmas águas."', motivos: 'Você respira liberdade, justiça inegociável e a imensidão de águas abertas que recusam qualquer tipo de correnteza ou opressão.' },
    'Feyre': { nome: 'Feyre Archeron', corte: 'Corte Noturna', genero: 'femea', imagem: '/assets/FeyreArcheron.jpg', arcano: 'Grã-Senhora da Noite', frase: '"Eu não sou a presa; sou a força que molda o próprio destino."', motivos: 'Sua alma é guiada pela arte, pela capacidade infinita de renascer das cinzas e pela coragem de transformar a dor na mais pura criação e liderança.' },
    'Nesta': { nome: 'Nesta Archeron', corte: 'Corte Noturna', genero: 'femea', imagem: '/assets/NesthaArcheron.jpg', arcano: 'Rainha das Chamas e do Metal', frase: '"Minha mente, minha lâmina, minhas regras."', motivos: 'Você possui uma força de vontade indomável, uma muralha de aço contra traumas e uma intensidade feroz que reivindica o próprio destino a ferro e fogo.' },
    'Elain': { nome: 'Elain Archeron', corte: 'Corte Primavera / Noturna', genero: 'femea', imagem: '/assets/ElainArcheron.jpg', arcano: 'A Vidente Silenciosa', frase: '"Há uma quietude nas flores que esconde raízes profundas."', motivos: 'Sob a aparente suavidade e o amor pelos jardins, reside uma intuição cortante e uma empatia silenciosa que enxerga além do véu do tempo.' },
    'Mor': { nome: 'Mor (Morrigan)', corte: 'Corte Noturna', genero: 'femea', imagem: '/assets/Morrigan.jpg', arcano: 'A Grã-Dama da Verdade', frase: '"Liberdade é a única coroa que vale a pena usar."', motivos: 'Você irradia verdade, uma alegria contagiante e um espírito inegociável que recusa correntes, lutando sempre pela autonomia e pela luz.' },
    'Amren': { nome: 'Amren', corte: 'Corte Noturna', genero: 'femea', imagem: '/assets/Amren.jpg', arcano: 'A Criatura Milenar', frase: '"Antiga, implacável e dona de mim mesma."', motivos: 'Sua essência é enigmática, milenar e dona de uma sabedoria cortante que impõe respeito absoluto em qualquer corte de Prythian.' },
    'Gwyn': { nome: 'Gwyneth Berdew', corte: 'Corte Noturna (Sacerdotisa)', genero: 'femea', imagem: '/assets/Gwyn.jpg', arcano: 'Sacerdotisa da Biblioteca', frase: '"Nasci do canto das ondas e encontrei o poder no silêncio da biblioteca."', motivos: 'Sua alma compartilha com Gwyn uma resiliência luminosa, o amor pelos segredos guardados entre livros antigos e a força de superar qualquer tempestade interior com graça e coragem.' },
    'Emerie': { nome: 'Emerie', corte: 'Corte Noturna (Asas de Vento)', genero: 'femea', imagem: '/assets/Emerie.jpg', arcano: 'Guerreira Illyriana', frase: '"Voar não é apenas ter asas, é recusar-se a aceitar correntes."', motivos: 'Você reflete a garra, a solidariedade entre irmãs de alma, a habilidade de transformar cicatrizes em asas e a coragem inabalável de desafiar limites impostos.' }
};

// --- DADOS DAS 10 PROVAÇÕES E CARTAS MÍSTICAS --- 
const perguntasQuizOriginal = [
    {
        id: 1,
        pergunta: "Quando o peso do mundo e das obrigações de Prythian pesa sobre seus ombros, onde sua alma busca refúgio?",
        cartas: [
            { id: 'c1_a', titulo: 'A Essência da Noite', descricao: 'Em uma torre silenciosa na Corte Noturna, sob um manto de estrelas e sombras protetoras.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Azriel', 'Mor'] },
            { id: 'c1_b', titulo: 'O Fogo Indomável', descricao: 'Junto a uma fogueira ardente nas montanhas illyrianas, ouvindo o vento uivar nas encostas.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Emerie', 'Tamlin'] },
            { id: 'c1_c', titulo: 'A Raiz Ancestral', descricao: 'Em um jardim tranquilo repleto de rosas esculpidas e terra fresca, longe de qualquer ruído.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Elain', 'Lucien', 'Gwyn'] },
            { id: 'c1_d', titulo: 'A Luz Prismática', descricao: 'Em um terraço ensolarado na Cidade da Luz Estelar, observando o horizonte brilhante e livre.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Nesta', 'Amren', 'Eris', 'Helion', 'Tarquin'] }
        ]        
    },
    {
        id: 2,
        pergunta: "Se você pudesse escolher apenas uma arma ou instrumento místico para carregar na jornada pelo Caldeirão, qual seria a sua escolha?",
        cartas: [
            { id: 'c2_a', titulo: 'Adagas de Silêncio', descricao: 'Sinete de sombras capazes de cortar o tecido do espaço e silenciar qualquer ameaça.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Azriel', 'Amren', 'Eris'] },
            { id: 'c2_b', titulo: 'Aço Illyriano', descricao: 'Uma espada pesada e formidável, forjada para resistir a qualquer impacto no campo de batalha.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Emerie', 'Tarquin'] },
            { id: 'c2_c', titulo: 'Pincéis de Criação', descricao: 'Tintas encantadas que dão vida e cor à magia primordial da terra e dos sonhos.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Elain', 'Lucien', 'Helion'] },
            { id: 'c2_d', titulo: 'Prisma de Verdade', descricao: 'Um cristal de luz pura que refracta a verdade e cega os inimigos da liberdade.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Rhysand', 'Nesta', 'Mor', 'Tamlin', 'Gwyn'] }
        ]
    },
    {
        id: 3,
        pergunta: "Diante de uma ameaça iminente que o(a) surpreende na escuridão, qual é a sua reação imediata?",
        cartas: [
            { id: 'c3_a', titulo: 'Tática Sombria', descricao: 'Mergulhar nas sombras e analisar friamente cada ponto fraco do adversário antes de agir.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Azriel', 'Eris'] },
            { id: 'c3_b', titulo: 'Investida Feroz', descricao: 'Avançar de frente com o fogo da fúria e o instinto protetor à flor da pele.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Helion', 'Emerie'] },
            { id: 'c3_c', titulo: 'Defesa da Terra', descricao: 'Erigir defesas sólidas e usar a astúcia e a paciência da terra para contra-atacar.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Nesta', 'Lucien'] },
            { id: 'c3_d', titulo: 'Diplomacia Astral', descricao: 'Usar a palavra, o charme ou a diplomacia para desarmar a situação antes do conflito.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Amren', 'Elain', 'Gwyn', 'Tarquin'] }
        ]
    },
    {
        id: 4,
        pergunta: "Como você lida com as memórias dolorosas e os fardos do passado que carrega na mente?",
        cartas: [
            { id: 'c4_a', titulo: 'Cofre Mental', descricao: 'Tranco-as em uma caixa de ferro trancada por feitiços mentais, revelando-as a ninguém.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Azriel', 'Amren'] },
            { id: 'c4_b', titulo: 'Combustível Bruto', descricao: 'Uso a dor como combustível para treinar mais duro e proteger quem amo.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Eris', 'Emerie'] },
            { id: 'c4_c', titulo: 'Renascimento Lento', descricao: 'Permito-me desabar e reconstruir-me lentamente, pétala por pétala.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Nesta', 'Elain', 'Gwyn'] },
            { id: 'c4_d', titulo: 'Sorriso Desafiador', descricao: 'Encaro-as com um sorriso e vivo o presente com intensidade, recusando prisões.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Lucien', 'Helion', 'Tarquin'] }
        ]
    },
    {
        id: 5,
        pergunta: "Entre todas as virtudes que definem o caráter de alguém em Prythian, qual você considera sagrada?",
        cartas: [
            { id: 'c5_a', titulo: 'Lealdade Oculta', descricao: 'A lealdade inabalável e a capacidade de guardar um segredo até a morte.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Azriel', 'Rhysand', 'Amren'] },
            { id: 'c5_b', titulo: 'Coragem Feroz', descricao: 'A coragem indomável de avançar para o perigo para salvar os inocentes.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Emerie', 'Helion'] },
            { id: 'c5_c', titulo: 'Resiliência Inverno', descricao: 'A força silenciosa para sobreviver a qualquer inverno e florescer de novo.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Nesta', 'Feyre', 'Elain', 'Gwyn'] },
            { id: 'c5_d', titulo: 'Espírito Livre', descricao: 'A alegria autêntica e o espírito livre que nenhuma corte consegue corromper.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Lucien', 'Eris', 'Tarquin'] }
        ]
    },
    {
        id: 6,
        pergunta: "Em uma grande celebração no coração de Velaris ou nas cortes ancestrais, onde é mais provável encontrá-lo(a)?",
        cartas: [
            { id: 'c6_a', titulo: 'Penumbra da Varanda', descricao: 'Observando tudo das sombras na penumbra, analisando as intenções ocultas.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Azriel', 'Rhysand', 'Eris'] },
            { id: 'c6_b', titulo: 'Centro do Salão', descricao: 'No centro do salão, rindo alto, bebendo o melhor vinho e desafiando guerreiros.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Mor', 'Helion', 'Emerie'] },
            { id: 'c6_c', titulo: 'Canto Reservado', descricao: 'Em um canto reservado conversando profundamente sobre arte, livros ou segredos.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Nesta', 'Elain', 'Gwyn', 'Amren'] },
            { id: 'c6_d', titulo: 'Pista Radiante', descricao: 'Dançando e socializando com todos, irradiando carisma e energia vibrante.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Tarquin', 'Tamlin', 'Lucien'] }
        ]
    },
    {
        id: 7,
        pergunta: "Se o Caldeirão lhe concedesse um único desejo irrevogável, o que você exigiria?",
        cartas: [
            { id: 'c7_a', titulo: 'Poder e Segredos', descricao: 'O poder supremo de proteger e governar os segredos mais profundos do reino.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Amren', 'Eris'] },
            { id: 'c7_b', titulo: 'Força Destruidora', descricao: 'A força intransponível para destruir todos os monstros que ousem ameaçar a paz.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Emerie'] },
            { id: 'c7_c', titulo: 'Cura e Harmonia', descricao: 'A cura e a harmonia perpétua para cicatrizar as feridas da terra e das pessoas.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Elain', 'Gwyn', 'Lucien'] },
            { id: 'c7_d', titulo: 'Liberdade Absoluta', descricao: 'A liberdade absoluta para que cada alma escolha o seu próprio destino sem amarras.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Tarquin', 'Nesta', 'Helion', 'Azriel'] }
        ]
    },
    {
        id: 8,
        pergunta: "Quando uma criatura ancestral ou um inimigo formidável bloqueia o seu caminho, qual é a sua tática?",
        cartas: [
            { id: 'c8_a', titulo: 'Barganha Fria', descricao: 'Uma barganha calculista, oferecendo algo de valor em troca de vantagem absoluta.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Eris', 'Amren'] },
            { id: 'c8_b', titulo: 'Ataque Direto', descricao: 'Um golpe direto, rápido e avassalador que mostra quem manda no território.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Emerie', 'Helion'] },
            { id: 'c8_c', titulo: 'Brecha Sutil', descricao: 'Observar os padrões da criatura, encontrando a brecha sutil na armadura.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Nesta', 'Feyre', 'Azriel', 'Lucien'] },
            { id: 'c8_d', titulo: 'Ironia Fina', descricao: 'Desconcertar o oponente com inteligência rápida, ironia fina e um sorriso cortante.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Tarquin', 'Elain', 'Gwyn'] }
        ]
    },
    {
        id: 9,
        pergunta: "Se a essência da sua energia mágica pudesse se manifestar visualmente à flor da pele, que cor ela teria?",
        cartas: [
            { id: 'c9_a', titulo: 'Azul Estelar', descricao: 'Um azul-noite profundo e enigmático, faiscante com pontos de luz estelar.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Azriel', 'Mor'] },
            { id: 'c9_b', titulo: 'Vermelho Solar', descricao: 'Um vermelho-fogo abrasador ou um dourado solar intenso e escaldante.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Helion', 'Tamlin', 'Eris', 'Emerie'] },
            { id: 'c9_c', titulo: 'Esmeralda Viva', descricao: 'Um verde-esmeralda vibrante da terra viva ou prata polida de aço antigo.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Feyre', 'Nesta', 'Elain', 'Lucien'] },
            { id: 'c9_d', titulo: 'Luz Iridescente', descricao: 'Uma luz prismática e iridescente que muda de tom com as cores da aurora.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Tarquin', 'Amren', 'Gwyn'] }
        ]
    },
    {
        id: 10,
        pergunta: "Para encerrar as provações, qual destas frases melhor sintetiza a sua filosofia perante a eternidade?",
        cartas: [
            { id: 'c10_a', titulo: 'Estrelas que Ouvem', descricao: 'Às estrelas que ouvem e aos sonhos que são atendidos na escuridão.', simbolo: '☽ ✦ ☾', corBorda: '#c084fc', pretendentes: ['Rhysand', 'Azriel'] },
            { id: 'c10_b', titulo: 'Triunfo no Fogo', descricao: 'Para a morte e o triunfo e todas as coisas intensas que vivemos no meio do fogo.', simbolo: '✧ 🜂 ✧', corBorda: '#e879f9', pretendentes: ['Cassian', 'Tamlin', 'Helion', 'Emerie', 'Eris'] },
            { id: 'c10_c', titulo: 'Lâmina do Destino', descricao: 'Eu não sou a presa; sou a lâmina e a força que molda o próprio destino.', simbolo: '🜄 ✤ 🜄', corBorda: '#a78bfa', pretendentes: ['Nesta', 'Feyre', 'Amren', 'Lucien'] },
            { id: 'c10_d', titulo: 'Preço da Liberdade', descricao: 'A liberdade vale cada gota de sangue e cada raio de sol que conquistamos.', simbolo: '★ 🜚 ★', corBorda: '#f472b6', pretendentes: ['Mor', 'Tarquin', 'Elain', 'Gwyn'] }
        ]
    }
];

// Função auxiliar para embaralhar as cartas aleatoriamente
const embaralharArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

export function QuizParceriaPrythian({ onNavigate }) {
    const [bloqueado, setBloqueado] = useState(false);
    const [parceiroAnterior, setParceiroAnterior] = useState('');

    // VERIFICAÇÃO DE BLOQUEIO INTEGRADA (EXIBE A CAIXA ELEGANTE SEM TRAVAR)
    useEffect(() => {
        const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
        const emailChave = usuarioSalvo?.email || usuarioSalvo?.nome || usuarioSalvo?.username;

        if (emailChave){
             const parceriaFeita = localStorage.getItem(`parceria_${emailChave}`);
             if (parceriaFeita) {
            try {
                const dados = JSON.parse(parceriaFeita);
                setParceiroAnterior(dados.parceiro || dados.nome || 'Vínculo Estelar');
            } catch (e) {
                setParceiroAnterior('Vínculo Estelar');
            }
            setBloqueado(true);
        }
    }
}, []);

    const [etapa, setEtapa] = useState('filtro');
    const [preferencia, setPreferencia] = useState(null);
    const [indicePergunta, setIndicePergunta] = useState(0);
    const [cartaSelecionada, setCartaSelecionada] = useState(null);
    const [pontosPretendentes, setPontosPretendentes] = useState({});
    const [perguntasQuiz, setPerguntasQuiz] = useState([]);

    // SE JÁ TIVER FEITO O TESTE, EXIBE A CAIXA DE AVISO ELEGANTE
    if (bloqueado) {
        return (
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100dvh',
                    background: 'radial-gradient(circle at 50% 15%, #230b45 0%, #0c031c 50%, #020005 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#f3e8ff',
                    fontFamily: "'Cormorant Garamond', serif",
                    padding: '20px',
                    zIndex: 100,
                }}
            >
                <div
                    style={{
                        maxWidth: '520px',
                        width: '100%',
                        background: 'rgba(18, 10, 42, 0.92)',
                        backdropFilter: 'blur(20px)',
                        border: '2px solid rgba(192, 132, 252, 0.6)',
                        borderRadius: '20px',
                        padding: '40px',
                        textAlign: 'center',
                        boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(168, 85, 247, 0.4)',
                    }}
                >
                    <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#c084fc', fontFamily: "'Cinzel', serif", marginBottom: '10px' }}>
                        ✦ VÍNCULO JÁ SELADO ✦
                    </div>
                    <h2 style={{ fontSize: '26px', color: '#ffffff', fontFamily: "'Cinzel', serif", marginBottom: '16px' }}>
                        As estrelas já escolheram
                    </h2>
                    <p style={{ fontSize: '17px', color: 'rgba(233, 213, 255, 0.9)', lineHeight: '1.6', marginBottom: '30px' }}>
                        O seu laço de parceria com <strong style={{ color: '#c084fc' }}>{parceiroAnterior}</strong> já foi gravado nas correntes do destino.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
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
                                boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)',
                            }}
                        >
                            Ver no Perfil ✦
                        </button>
                        <button
                            onClick={() => onNavigate?.('welcome')}
                            style={{
                                background: 'rgba(28, 12, 56, 0.85)',
                                border: '1.5px solid rgba(192, 132, 252, 0.5)',
                                color: '#e9d5ff',
                                padding: '12px 24px',
                                borderRadius: '8px',
                                fontSize: '11px',
                                letterSpacing: '2.5px',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                fontFamily: "'Cinzel', serif",
                                fontWeight: '600',
                            }}
                        >
                            Voltar ao Início
                        </button>
                    </div>
                </div>
            </div>
        );
    }
    const iniciarQuizComEmbaralhamento = (pref) => {
        setPreferencia(pref);
        const perguntasEmbaralhadas = perguntasQuizOriginal.map(q => ({
            ...q,
            cartas: embaralharArray(q.cartas)
        }));
        setPerguntasQuiz(perguntasEmbaralhadas);
        setEtapa('perguntas');
    };

    const estrelas = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 3.5 + 1,
        duration: Math.random() * 2 + 1,
        delay: Math.random() * 2,
    }));

    const calcularParceiroVencedor = () => {
        let candidatos = Object.keys(pretendentesDados);

        if (preferencia === 'machos') {
            candidatos = candidatos.filter(c => pretendentesDados[c].genero === 'macho');
        } else if (preferencia === 'femeas') {
            candidatos = candidatos.filter(c => pretendentesDados[c].genero === 'femea');
        }

        let melhorCandidato = candidatos[0] || 'Rhysand';
        let maiorPontos = -1;

        candidatos.forEach(candidato => {
            const pontos = pontosPretendentes[candidato] || 0;
            if (pontos > maiorPontos) {
                maiorPontos = pontos;
                melhorCandidato = candidato;
            }
        });

        return pretendentesDados[melhorCandidato];
    };
    const handleEscolherCarta = (carta) => {
    setCartaSelecionada(carta.id);

    setPontosPretendentes(prev => {
        const novo = { ...prev };
        carta.pretendentes.forEach(pretendente => {
            novo[pretendente] = (novo[pretendente] || 0) + 1;
        });
        return novo;
    });

    setTimeout(() => {
        if (indicePergunta < perguntasQuiz.length - 1) {
            setIndicePergunta(prev => prev + 1);
            setCartaSelecionada(null);
        } else {
            // CALCULA E GRAVA NO LOCALSTORAGE AO TERMINAR
            let candidatos = Object.keys(pretendentesDados);
            if (preferencia === 'machos') {
                candidatos = candidatos.filter(c => pretendentesDados[c].genero === 'macho');
            } else if (preferencia === 'femeas') {
                candidatos = candidatos.filter(c => pretendentesDados[c].genero === 'femea');
            }

            let melhorCandidato = candidatos[0] || 'Rhysand';
            let maiorPontos = -1;

            // Soma a última carta escolhida aos pontos
            const pontosFinais = { ...pontosPretendentes };
            carta.pretendentes.forEach(p => {
                pontosFinais[p] = (pontosFinais[p] || 0) + 1;
            });

            candidatos.forEach(candidato => {
                const pontos = pontosFinais[candidato] || 0;
                if (pontos > maiorPontos) {
                    maiorPontos = pontos;
                    melhorCandidato = candidato;
                }
            });

            const vencedorObj = pretendentesDados[melhorCandidato];

            try {
                const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioPrythian') || '{}');
                const emailChave = usuarioSalvo?.email || usuarioSalvo?.nome || usuarioSalvo?.username;

                if (emailChave) {
                    if (!localStorage.getItem(`parceria_${emailChave}`)) {
                        const dadosParceria = {
                            parceiro: vencedorObj.nome,
                            arcano: vencedorObj.arcano,
                        };
                        localStorage.setItem(`parceria_${emailChave}`, JSON.stringify(dadosParceria));
                        console.log("Parceria salva com sucesso para:", emailChave);
                    }
                } else {
                    console.warn('Parceria NÃO salva: usuário sem e-mail/nome no localStorage (usuarioPrythian).');
                }

                setEtapa('resultado');
            } catch (e) {
                console.error("Erro ao salvar parceria:", e);
            }
        }
    }, 900);
};

    

    const parceiroFinal = etapa === 'resultado' ? calcularParceiroVencedor() : null;

    return (
        <div
            className="pq-raiz"
            style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100dvh',
                backgroundColor: '#030107',
                backgroundImage: `linear-gradient(rgba(3, 1, 7, 0.8), rgba(5, 2, 15, 0.95)), url('/Noturna.jpg')`,
                backgroundSize: 'cover', backgroundPosition: 'center',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                alignItems: 'center', color: '#ffffff', boxSizing: 'border-box',
                padding: '20px', zIndex: 100, overflowY: 'auto',
            }}
        >
            <style>{`
                /* Tablet, notebook e Windows: menos espaço em cima */
                @media (min-width: 768px) {
                    .pq-raiz { padding-top: clamp(12px, 2vh, 24px) !important; }
                }
                /* Tablet largo / notebook: 4 cartas na linha, um pouco mais baixas */
                @media (min-width: 1101px) and (max-width: 1280px) {
                    .pq-carta { height: 320px !important; }
                    .pq-carta p { font-size: 15px !important; }
                }
                /* Telas baixas (Windows com escala de 125% ou 150%) */
                @media (min-width: 768px) and (max-height: 780px) {
                    .pq-carta { height: 290px !important; }
                }
                /* Tablet em pé ou menor: cartas em grade 2x2 (4 em linha ficavam apertadas) */
                @media (min-width: 768px) and (max-width: 1100px) {
                    .pq-cartas { flex-wrap: wrap !important; justify-content: center !important; gap: 18px !important; }
                    .pq-carta { width: calc(50% - 10px) !important; height: 230px !important; max-width: 360px; }
                }
            `}</style>

            {/* Estrelas */}
            {estrelas.map((estrela) => (
                <motion.div key={estrela.id} animate={{ opacity: [0.1, 1, 0.1], scale: [0.6, 1.4, 0.6] }} transition={{ duration: estrela.duration, repeat: Infinity, delay: estrela.delay }} style={{ position: 'fixed', top: estrela.top, left: estrela.left, width: `${estrela.size}px`, height: `${estrela.size}px`, backgroundColor: '#fff', borderRadius: '50%', boxShadow: '0 0 10px rgba(216, 180, 254, 0.95), 0 0 4px #fff', pointerEvents: 'none', zIndex: 1 }} />
            ))}

            {/* Cabeçalho */}
            <header style={{ textAlign: 'center', zIndex: 10, marginTop: '5px' }}>
                <span style={{ fontSize: '13px', letterSpacing: '3px', fontFamily: "'Cinzel', serif", color: '#e9d5ff', fontWeight: '700', textTransform: 'uppercase' }}>
                    ✦ Cartas Ancestrais de Prythian ✦
                </span>
                <h1 style={{ fontSize: '30px', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#ffffff', margin: '4px 0 0 0', textShadow: '0 0 25px rgba(168, 85, 247, 0.9)', letterSpacing: '2px' }}>
                    O Teste de Parceria
                </h1>
            </header>

            <AnimatePresence mode="wait">
                {/* ETAPA 1: FILTRO DE AFINIDADE */}
                {etapa === 'filtro' && (
                    <motion.div
                        key="filtro"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            flex: 1, zIndex: 10, maxWidth: '800px', width: '100%', textAlign: 'center', gap: '25px',
                            background: 'radial-gradient(circle, rgba(25, 12, 50, 0.95) 0%, rgba(5, 2, 15, 0.9) 100%)',
                            padding: '40px 35px', borderRadius: '24px', border: '2px solid rgba(192, 132, 252, 0.5)',
                            boxShadow: '0 0 50px rgba(168, 85, 247, 0.5)', margin: 'auto'
                        }}
                    >
                        <h2 style={{ fontSize: '24px', fontFamily: "'Cinzel', serif", color: '#f3e8ff', margin: 0, letterSpacing: '2px' }}>
                            O Chamado do Destino
                        </h2>
                        <p style={{ fontSize: '18px', fontFamily: "'Cormorant Garamond', serif", color: '#f3e8ff', margin: 0, lineHeight: '1.6', fontWeight: '500' }}>
                            Para onde os sussurros do seu coração e os ventos de Prythian o/a guiam nas provações que se avizinham?
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', marginTop: '10px' }}>
                            {[
                                { id: 'machos', label: 'Pelos corredores sombrios e cortesias ferozes dos machos de Prythian.' },
                                { id: 'femeas', label: 'Pelas chamas indomáveis e elegância letal das fêmeas de Prythian.' },
                                { id: 'ambos', label: 'Por ambas as forças; a beleza e o poder não conhecem gênero.' }
                            ].map((opcao) => (
                                <button
                                    key={opcao.id}
                                    onClick={() => iniciarQuizComEmbaralhamento(opcao.id)}
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(110, 45, 170, 0.8) 0%, rgba(45, 18, 80, 0.95) 100%)',
                                        color: '#ffffff', border: '1px solid rgba(216, 180, 254, 0.6)',
                                        padding: '18px 24px', borderRadius: '14px', fontSize: '16px',
                                        fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', cursor: 'pointer', textAlign: 'left',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.6)', transition: 'all 0.2s ease',
                                    }}
                                >
                                    ✦ {opcao.label}
                                </button>
                            ))}
                        </div>

                        <span 
                            onClick={() => onNavigate?.('parceria-lobby')}
                            style={{ fontSize: '13px', letterSpacing: '2px', color: '#d8b4fe', fontFamily: "'Cinzel', serif", fontWeight: '600', cursor: 'pointer', marginTop: '10px' }}
                        >
                            ← Retornar ao Lobby
                        </span>
                    </motion.div>
                )}

                {/* ETAPA 2: AS PROVAÇÕES COM CARTAS EMBARALHADAS */}
                {etapa === 'perguntas' && perguntasQuiz.length > 0 && (
                    <motion.div
                        key={`pergunta-${indicePergunta}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.5 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, zIndex: 10, width: '100%', maxWidth: '1250px', padding: '10px', margin: 'auto' }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                            <span style={{ fontSize: '13px', color: '#d8b4fe', fontFamily: "'Cinzel', serif", letterSpacing: '2px', fontWeight: '600' }}>
                                Provação {indicePergunta + 1} de {perguntasQuiz.length} &bull; Afinidade: {preferencia?.toUpperCase()}
                            </span>
                            <h2 style={{ fontSize: '25px', fontFamily: "'Cinzel', serif", color: '#ffffff', margin: '8px 0 10px 0', maxWidth: '950px' }}>
                                {perguntasQuiz[indicePergunta].pergunta}
                            </h2>
                        </div>

                        <div className="pq-cartas" style={{ display: 'flex', justifyContent: 'space-around', width: '100%', gap: '15px' }}>
                            {perguntasQuiz[indicePergunta].cartas.map((carta) => (
                                <motion.div
                                    key={carta.id}
                                    className="pq-carta"
                                    whileHover={!cartaSelecionada ? { y: -12, scale: 1.02 } : {}}
                                    onClick={() => !cartaSelecionada && handleEscolherCarta(carta)}
                                    style={{
                                        width: '23%', height: '350px', borderRadius: '18px',
                                        background: 'radial-gradient(circle, rgba(40, 18, 75, 0.95) 0%, rgba(10, 5, 25, 0.98) 100%)',
                                        cursor: cartaSelecionada ? 'default' : 'pointer',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
                                        padding: '20px', boxSizing: 'border-box',
                                        border: `2px solid ${cartaSelecionada === carta.id ? carta.corBorda : 'rgba(216, 180, 254, 0.4)'}`,
                                        boxShadow: cartaSelecionada === carta.id ? `0 0 40px ${carta.corBorda}` : '0 4px 25px rgba(168, 85, 247, 0.3)',
                                        opacity: cartaSelecionada && cartaSelecionada !== carta.id ? 0.3 : 1,
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    <span style={{ fontSize: '12px', letterSpacing: '2px', color: carta.corBorda, fontFamily: "'Cinzel', serif", fontWeight: '700', textTransform: 'uppercase', textAlign: 'center' }}>
                                        {carta.titulo}
                                    </span>
                                    
                                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 4px' }}>
                                        <p style={{ fontSize: '16px', fontFamily: "'Cormorant Garamond', serif", color: '#f3e8ff', lineHeight: '1.5', margin: 0, fontWeight: '500' }}>
                                            {carta.descricao}
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '20px', color: carta.corBorda, fontFamily: "'Cinzel', serif" }}>
                                            {carta.simbolo}
                                        </span>
                                        <span style={{ fontSize: '12px', color: carta.corBorda, fontFamily: "'Cinzel', serif", fontWeight: '700', letterSpacing: '2px' }}>
                                            ✦ Escolher ✦
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '8px', marginTop: '30px' }}>
                            {perguntasQuiz.map((_, i) => (
                                <div key={i} style={{ width: '9px', height: '9px', borderRadius: '50%', background: i === indicePergunta ? '#c084fc' : 'rgba(168, 85, 247, 0.3)' }} />
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* ETAPA 3: REVELAÇÃO AMPLIADA COM AS FOTOS E OS MOTIVOS */}
                {etapa === 'resultado' && parceiroFinal && (
                    <motion.div
                        key="resultado"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
                            flex: 1, zIndex: 10, width: '100%', maxWidth: '850px', padding: '30px 20px',
                            boxSizing: 'border-box', gap: '35px', margin: '20px auto'
                        }}
                    >
                        {/* CARTA PRINCIPAL DO PERSONAGEM (AMPLIADA) */}
                        <div
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                                width: '100%', maxWidth: '580px',
                                background: 'radial-gradient(circle, rgba(35, 15, 70, 0.95) 0%, rgba(8, 3, 20, 0.98) 100%)',
                                border: '3px solid #c084fc', borderRadius: '28px', padding: '35px 30px',
                                boxShadow: '0 0 60px rgba(192, 132, 252, 0.6), inset 0 0 30px rgba(168, 85, 247, 0.3)',
                                boxSizing: 'border-box'
                            }}
                        >
                            <span style={{ fontSize: '12px', letterSpacing: '3px', fontFamily: "'Cinzel', serif", color: '#d8b4fe', fontWeight: '700', textTransform: 'uppercase' }}>
                                ✦ Parceria Eterna Revelada ✦
                            </span>

                            {/* Imagem Ampliada */}
                            <div style={{ width: '280px', height: '360px', borderRadius: '16px', overflow: 'hidden', border: '2px solid rgba(216, 180, 254, 0.7)', margin: '20px 0', boxShadow: '0 0 35px rgba(168, 85, 247, 0.6)' }}>
                                <img src={parceiroFinal.imagem} alt={parceiroFinal.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <h2 style={{ fontSize: '28px', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#ffffff', margin: '5px 0', textShadow: '0 0 20px rgba(192,132,252,0.9)' }}>
                                {parceiroFinal.nome}
                            </h2>

                            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: '#d8b4fe', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', fontWeight: '600' }}>
                                {parceiroFinal.corte}
                            </span>

                            <p style={{ fontSize: '18px', fontFamily: "'Cormorant Garamond', serif", color: '#f3e8ff', fontStyle: 'italic', margin: '0 0 10px 0', lineHeight: '1.5', fontWeight: '500' }}>
                                {parceiroFinal.frase}
                            </p>
                        </div>

                        {/* PAINEL DE MOTIVOS */}
                        <div
                            style={{
                                width: '100%', maxWidth: '720px',
                                background: 'radial-gradient(circle, rgba(20, 10, 40, 0.95) 0%, rgba(5, 2, 15, 0.98) 100%)',
                                border: '2px solid rgba(192, 132, 252, 0.5)', borderRadius: '24px', padding: '35px 30px',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.8)', textAlign: 'center', boxSizing: 'border-box'
                            }}
                        >
                            <h3 style={{ fontSize: '20px', fontFamily: "'Cinzel', serif", color: '#d8b4fe', letterSpacing: '2px', marginBottom: '18px', textTransform: 'uppercase', textShadow: '0 0 10px rgba(192,132,252,0.6)' }}>
                                ✦ Por que o Caldeirão escolheu {parceiroFinal.nome}? ✦
                            </h3>
                            <p style={{ fontSize: '18px', fontFamily: "'Cormorant Garamond', serif", color: '#ffffff', lineHeight: '1.7', margin: 0, fontWeight: '500' }}>
                                {parceiroFinal.motivos}
                            </p>
                            <p style={{ fontSize: '15px', fontFamily: "'Cormorant Garamond', serif", color: 'rgba(233, 213, 255, 0.85)', fontStyle: 'italic', marginTop: '18px', lineHeight: '1.5' }}>
                                As escolhas de cartas feitas nas 10 provações ecoam diretamente nos anseios, na coragem e na essência que esta alma de Prythian reconhece como sua contraparte eterna.
                            </p>

                            <button
                                onClick={() => onNavigate?.('perfil')}
                                style={{
                                    background: 'linear-gradient(135deg, #c084fc 0%, #9333ea 100%)',
                                    color: '#fff', border: 'none', padding: '16px 36px', borderRadius: '14px',
                                    cursor: 'pointer', fontFamily: "'Cinzel', serif", fontSize: '13px', fontWeight: '700', letterSpacing: '2px',
                                    boxShadow: '0 0 30px rgba(192, 132, 252, 0.9)', marginTop: '28px', transition: 'transform 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                ✦ Ver Perfil e Carteirinha ✦
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}