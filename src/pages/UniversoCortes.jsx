import React, { useState } from 'react';
import { motion } from 'framer-motion';
import fundoPrimaveril from '/assets/CortePrimaveril.jpg';
import fundoCorteNoturna from '/assets/CorteNoturna.jpg';
import fundoCorteEstival from '/assets/CorteEstival.jpg';
import fundoCorteCrepuscular from '/assets/CorteCrepuscular.jpg';
import fundoCorteInvernal from '/assets/CorteInvernal.jpg';
import fundoCorteDiurna from '/assets/CorteDiurna.jpg';
import fundoCorteOutonal from '/assets/CorteOutonal.jpg';

const cortesDados = {
  primaveril: {
    id: 'primaveril',
    nomeMenu: 'PRIMAVERIL',
    nomeCorteGigante: 'CORTE PRIMAVERIL',
    subtitulo: 'O Eterno Reflorescer • Prythian',
    descricaoResumida: 'Refúgio de campos verdejantes, florestas encantadas e mansões em pedra branca sob a tutela do Grão-Senhor Tamlin.',
    graoSenhorNome: 'Tamlin',
    poder: 'Magia da Terra, Metamorfose & Proteção de Fronteiras',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Tamlin possui uma força descomunal ligada à terra e a capacidade de se transformar em uma fera letal. Sob sua tutela, a corte protege ferozmente suas fronteiras contra invasores de Hybern.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Inclui a imponente Mansão de Tamlin, cercada por jardins luxuriantes, fontes cristalinas e os extensos campos verdejantes que guardam os segredos feéricos.',
    conteudoExtraTitulo: 'A História & Tradições',
    conteudoExtraTexto: 'A Corte Primaveril é conhecida pelas suas celebrações de renovação, como a Grande Cerimónia de Calan Mai. Embora pacífica em tempos normais, a sua geografia serve como a primeira linha de defesa estratégica de Prythian contra ameaças externas.',
    historiaParagrafos: [
      'A Corte Primaveril é a mais meridional de Prythian e a única que toca a Muralha, a barreira mágica que separa as terras feéricas das Terras Mortais. A Muralha nasceu há cerca de quinhentos anos, no fim da guerra em que os humanos se rebelaram contra a escravidão imposta pelos feéricos. O tratado que encerrou o conflito aboliu a escravidão e a ergueu ao longo da fronteira sul da corte.',
      'Quando Amarantha tomou o poder e se declarou Alta Rainha de Prythian, governando do seu trono sob a Montanha, a Corte Primaveril foi a única que não foi forçada a viver sob o seu domínio. Em vez disso, ela amaldiçoou o Grão-Senhor Tamlin, dando-lhe quarenta e nove anos para quebrar a maldição.',
      'Hoje, a corte é lembrada pelos seus campos floridos e pelas celebrações do fogo, como o Calanmai, o festival que marca a força da terra e da renovação.',
    ],
    territorios: [
      { nome: 'A Mansão de Tamlin', texto: 'Uma vasta propriedade envolta em rosas e hera, com jardins e terrenos que se estendem pela floresta. É a sede do Grão-Senhor.' },
      { nome: 'A Muralha', texto: 'A fronteira sul da corte, o único ponto onde Prythian toca a barreira que a separa das Terras Mortais.' },
      { nome: 'Colinas, Florestas e Lagos', texto: 'Colinas verdejantes, florestas densas e lagos de águas cristalinas e sem fundo marcam a paisagem da corte.' },
    ],
    corPrimaria: '#10b981',
    corSecundaria: '#fde047',
    fundoImagem: fundoPrimaveril,
  },
  noturna: {
    id: 'noturna',
    nomeMenu: 'NOTURNA',
    nomeCorteGigante: 'CORTE NOTURNA',
    subtitulo: 'A Cidade Starlight • Velaris & Noite',
    descricaoResumida: 'O reino mais poderoso do continente, onde a luz das estrelas e as sombras dançam sob a liderança de Rhysand e Feyre.',
    graoSenhorNome: 'Rhysand & Feyre',
    poder: 'Magia Estelar, Ilusões & Poderes Mentais Ancestrais',
    caixaTopoTitulo: 'Os Grão-Senhores',
    caixaTopoTexto: 'Rhysand e Feyre protegem seu povo nas sombras e na luz, unindo o poder estelar de Velaris a uma força inabalável de justiça e união entre todas as cortes.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Abriga a deslumbrante Velaris, a Cidade Starlight, além da formidável Casa do Vento esculpida nos penhascos altíssimos e os palácios de sombras.',
    conteudoExtraTitulo: 'A Verdadeira Face da Noite',
    conteudoExtraTexto: 'Por detrás da fachada temida que mantinha perante o resto de Prythian, a Corte Noturna abriga a sociedade mais avançada, artística e acolhedora de todo o mundo feérico.',
    historiaParagrafos: [
      'A Corte Noturna é a maior e a mais temida de Prythian, estendendo-se pelo extremo norte do continente, numa terra de escuridão e luz de estrelas. A sua fama sempre foi a de um reino cruel e perigoso, e essa reputação foi cuidadosamente mantida pelos seus governantes.',
      'Por trás dessa fama escondia-se Velaris, a Cidade Starlight, protegida por feitiços e ocultada do resto do mundo. Ali viviam artistas, músicos e o Círculo Íntimo de Rhysand, longe dos olhares dos que conheciam apenas o terror da Corte dos Pesadelos, a face que a corte mostrava a Prythian.',
      'Com Rhysand como Grão-Senhor e, mais tarde, Feyre como Grã-Senhora, a corte uniu-se aos outros reinos para enfrentar a ameaça de Hybern.',
    ],
    territorios: [
      { nome: 'Velaris, a Cidade Starlight', texto: 'A cidade escondida por feitiços, conhecida pela arte, pela cultura e pela vida pacífica. É o coração secreto da corte e o lar do Círculo Íntimo.' },
      { nome: 'A Cidade Entalhada', texto: 'Também chamada Corte dos Pesadelos, é a cidade esculpida na montanha, associada à escuridão e às disputas de poder.' },
      { nome: 'A Casa do Vento', texto: 'A morada de Rhysand e Feyre, esculpida nos penhascos que dominam Velaris.' },
      { nome: 'As Montanhas do Norte', texto: 'Vastas terras geladas de escuridão e luz de estrelas, onde vivem também os guerreiros illyrianos.' },
    ],
    corPrimaria: '#38bdf8',
    corSecundaria: '#8ec7ff',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #040814 0%, #02040a 60%, #010103 100%)',
    fundoImagem: fundoCorteNoturna,
  },
  estival: {
    id: 'estival',
    nomeMenu: 'ESTIVAL',
    nomeCorteGigante: 'CORTE ESTIVAL',
    subtitulo: 'Palácio de Cristal • Mares Resplandecentes',
    descricaoResumida: 'Um reino deslumbrante banhado por águas cristalinas, palácios de coral e luz solar perpétua governado por Tarquin.',
    graoSenhorNome: 'Tarquin',
    poder: 'Magia de Água, Correntes & Marés',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Tarquin comanda as marés e os oceanos com sabedoria, unindo uma força fluvial formidável a uma profunda dedicação à liberdade, arte e diplomacia.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende os mares resplandecentes, ilhas paradisíacas e palácios de coral esculpidos com maravilhas arquitetónicas marinhas.',
    conteudoExtraTitulo: 'Cultura & Comércio',
    conteudoExtraTexto: 'Um ponto de encontro vibrante para trocas comerciais e culturais, onde a música e a celebração da vida marinha nunca cessam.',
    historiaParagrafos: [
      'Situada a oeste do Outono e ao norte da Primavera, a Corte Estival é um reino de praias, oceano e clima quente, com cidades vibrantes banhadas pelo mar. O seu Grão-Senhor, Tarquin, é o mais jovem dos sete.',
      'A capital, Adriata, ergue-se em torno de uma ilha-montanha numa baía em forma de meia-lua, e a corte reúne quatro cidades ligadas ao mar.',
      'Tradicionalmente, era a corte que celebrava o solstício de verão, uma festa que mais tarde também passou a ser celebrada na Primavera. Na guerra contra Hybern, a corte fez parte da aliança contra o rei.',
    ],
    territorios: [
      { nome: 'Adriata', texto: 'A capital da corte, construída em torno de uma ilha-montanha numa baía em forma de meia-lua.' },
      { nome: 'As Quatro Cidades', texto: 'Um conjunto de cidades vibrantes de comércio, música e vida junto ao mar.' },
      { nome: 'Praias e Mares', texto: 'Praias, águas quentes e oceanos resplandecentes que definem o reino e a magia das marés do seu Grão-Senhor.' },
    ],
    corPrimaria: '#38bdf8',
    corSecundaria: '#a2d7f1',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #0c2340 0%, #061122 60%, #02060d 100%)',
    fundoImagem: fundoCorteEstival,
  },
  diurna: {
    id: 'diurna',
    nomeMenu: 'DIURNA',
    nomeCorteGigante: 'CORTE DIURNA',
    subtitulo: 'A Luz do Conhecimento • Terras de Helion',
    descricaoResumida: 'O bastião da sabedoria, de bibliotecas perdidas e do poder luminoso do sol governado por Helion.',
    graoSenhorNome: 'Helion',
    poder: 'Magia Solar, Feitiços Ancestrais & Voo',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Helion é o senhor do feitiço e da luz solar, dono de uma elegância incomparável e de segredos ancestrais poderosos guardados na sua corte de mármore e ouro.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Abriga imponentes palácios dourados banhados pela luz do dia e vastos acervos de conhecimento esquecido pelo resto de Prythian.',
    conteudoExtraTitulo: 'O Legado Académico',
    conteudoExtraTexto: 'Reconhecida como o coração intelectual do mundo feérico, atraindo estudiosos e criaturas ávidas por desvendar os mistérios da magia antiga.',
    historiaParagrafos: [
      'A Corte Diurna fica no norte de Prythian, para lá da Corte do Amanhecer. É conhecida pelas suas imensas bibliotecas e arquivos, que guardam grande parte da história e dos segredos do mundo feérico.',
      'O seu Grão-Senhor, Helion, o Rompe-Feitiços, é um estudioso da magia antiga e transformou a corte num refúgio de saber, atraindo estudiosos de todo o continente.',
      'Na guerra contra Hybern, Helion uniu-se aos outros Grão-Senhores, pondo o seu conhecimento ao serviço da aliança.',
    ],
    territorios: [
      { nome: 'As Grandes Bibliotecas', texto: 'Vastos acervos de livros, pergaminhos e feitiços esquecidos, onde repousa grande parte da história de Prythian.' },
      { nome: 'Os Palácios Dourados', texto: 'Palácios de mármore e ouro banhados pela luz do dia, sede da corte de Helion.' },
      { nome: 'As Terras Luminosas', texto: 'Paisagens claras e abertas no norte do continente, onde a luz do sol é a protagonista.' },
    ],
    corPrimaria: '#fbbf24',
    corSecundaria: '#fef08a',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #221508 0%, #110a03 60%, #060301 100%)',
    fundoImagem: fundoCorteDiurna,
  },
  outonal: {
    id: 'outonal',
    nomeMenu: 'OUTONAL',
    nomeCorteGigante: 'CORTE OUTONAL',
    subtitulo: 'O Trono de Fogo e Folhas • Terras de Beron',
    descricaoResumida: 'Governada pelo severo Grão-Senhor Beron, a Corte Outonal destaca-se pelas florestas em tons de âmbar, castelos de pedra escura e um poder ancestral ligado às chamas.',
    graoSenhorNome: 'Beron Vanserra',
    poder: 'Magia das Chamas, Calor Abrasador & Fogo Ancestral',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Beron comanda o seu reino com punho de ferro e astúcia política implacável, detendo um controle formidável sobre o fogo e rajadas de energia destrutiva.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende castelos imponentes rodeados por florestas perenes de outono, onde as folhas douradas caem eternamente sob uma luz solar de entardecer.',
    conteudoExtraTitulo: 'A Dinastia Vanserra',
    conteudoExtraTexto: 'Lar de uma das famílias mais complexas e influentes de Prythian, marcada por rivalidades profundas e uma guarda feroz das suas fronteiras e segredos.',
    historiaParagrafos: [
      'A Corte Outonal ocupa as terras do leste dos reinos sazonais, ao norte da Primavera e a leste do Verão: uma região de florestas, campos agrícolas e folhagem em tons de fogo.',
      'O seu Grão-Senhor, Beron Vanserra, governa a partir da Casa da Floresta, uma vasta sede entre as árvores, com níveis escavados no subsolo. O poder da corte está ligado ao fogo, e a política é dura e implacável.',
      'A família Vanserra é uma das mais influentes de Prythian: entre os seus filhos estão Eris, o herdeiro, e Lucien, o mais novo.',
    ],
    territorios: [
      { nome: 'A Casa da Floresta', texto: 'A vasta sede de Beron, construída entre as árvores e com níveis escavados sob a terra.' },
      { nome: 'Florestas e Campos do Leste', texto: 'Florestas e terras agrícolas banhadas por uma luz de entardecer, onde as folhas douradas caem sem parar.' },
      { nome: 'O Coração dos Reinos Sazonais', texto: 'Ao norte da Primavera e a leste do Verão, a corte ocupa uma posição central entre as cortes das estações.' },
    ],
    corPrimaria: '#d97706',
    corSecundaria: '#fbbf24',
    fundoImagem: fundoCorteOutonal, 
  },
  invernal: {
    id: 'invernal',
    nomeMenu: 'INVERNAL',
    nomeCorteGigante: 'CORTE INVERNAL',
    subtitulo: 'O Glacial Indomável • Terras de Kallias',
    descricaoResumida: 'Reino de montanhas cobertas de neve eterna, palácios de cristal gélido e ventos cortantes sob o comando de Kallias.',
    graoSenhorNome: 'Kallias',
    poder: 'Magia de Gelo, Nevascas & Frio Letal',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Kallias domina o gelo e as nevascas com poder absoluto. Sob sua carapaça fria, ele protege ferozmente seu povo e sua amada Viviane.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Compreende os picos gélidos e intransponíveis do norte de Prythian, brilhando sob o reflexo da lua nas geleiras.',
    conteudoExtraTitulo: 'Resiliência do Norte',
    conteudoExtraTexto: 'Um território onde apenas os mais fortes sobrevivem, mantendo uma forte união interna e tradições seculares de proteção contra intempéries mágicas.',
    historiaParagrafos: [
      'A Corte Invernal é a mais setentrional dos reinos sazonais, ao norte do Verão e do Outono. É uma terra de neve, pinheiros e palácios, onde o frio molda tanto a paisagem como o carácter do seu povo.',
      'O Grão-Senhor Kallias governa a corte e domina o gelo e as nevascas. Sob a aparência fria, é um líder leal ao seu povo e à sua família.',
      'Na guerra contra Hybern, Kallias ficou ao lado de Rhysand e dos outros Grão-Senhores.',
    ],
    territorios: [
      { nome: 'Os Picos Gelados', texto: 'Montanhas cobertas de neve eterna e geleiras que brilham sob a lua.' },
      { nome: 'Os Palácios de Gelo', texto: 'Palácios de cristal gélido que se erguem sobre a neve, sede do Grão-Senhor.' },
      { nome: 'Pinhais sob a Neve', texto: 'Florestas de pinheiros e planícies brancas onde só os mais fortes sobrevivem.' },
    ],
    corPrimaria: '#38bdf8',
    corSecundaria: '#bae6fd',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #030f1c 0%, #01070e 60%, #000306 100%)',
    fundoImagem: fundoCorteInvernal,
  },
  crepuscular: {
    id: 'crepuscular',
    nomeMenu: 'CREPUSCULAR',
    nomeCorteGigante: 'CORTE CREPUSCULAR',
    subtitulo: 'O Brilho do Crepúsculo • Terras de Thesan',
    descricaoResumida: 'Um refúgio de paz e sabedoria iluminado pelos tons dourados e rosados do pôr do sol sob a tutela de Thesan.',
    graoSenhorNome: 'Thesan',
    poder: 'Magia de Cura, Ilusões & Encantos',
    caixaTopoTitulo: 'O Grão-Senhor',
    caixaTopoTexto: 'Thesan é o guardião de dons curativos raros e de uma beleza impressionante. Sua corte é um refúgio de paz iluminada pelos tons dourados.',
    caixaBaixoTitulo: 'Domínio & Locais',
    caixaBaixoTexto: 'Cidades esculpidas em tons dourados e mármore cor-de-rosa, banhadas pela luz eterna do entardecer feérico.',
    conteudoExtraTitulo: 'O Templo de Cura',
    conteudoExtraTexto: 'Famosa pelos seus hospitais e centros de cura avançados onde feridos de todo o continente encontram refúgio e recuperação.',
    historiaParagrafos: [
      'Situada ao norte da Corte Invernal, a Corte Crepuscular é uma terra exuberante sob um céu de nascer do sol, conhecida pelo seu palácio nas montanhas, entre as nuvens.',
      'O Grão-Senhor Thesan governa com bondade e sabedoria, e a corte é associada à cura e a uma atmosfera tranquila e espiritual.',
      'Na guerra contra Hybern, Thesan foi um dos Grão-Senhores aliados.',
    ],
    territorios: [
      { nome: 'O Palácio nas Nuvens', texto: 'A sede da corte, um palácio nas montanhas, erguido acima das nuvens.' },
      { nome: 'Os Campos do Amanhecer', texto: 'Campos exuberantes sob o céu do nascer do sol, em tons dourados e rosados.' },
      { nome: 'Os Templos de Cura', texto: 'Locais de cura e recolhimento onde os feridos encontram refúgio e recuperação.' },
    ],
    corPrimaria: '#eab308',
    corSecundaria: '#fef08a',
    fundoPagina: 'radial-gradient(circle at 50% 30%, #291c06 0%, #171003 60%, #0a0601 100%)',
    fundoImagem: fundoCorteCrepuscular,
  },
};

const numeraisRomanos = ['I', 'II', 'III', 'IV', 'V', 'VI'];

// ============================================================
// RAMIEL & RITO DE SANGUE (telas extras da Corte Noturna)
// Para usar uma imagem própria do Ramiel, importe-a lá em cima, por exemplo:
//   import fundoRamiel from '/assets/Ramiel.jpg';
// e apague a linha "const fundoRamiel = ..." abaixo.
// ============================================================
const fundoRamiel = fundoCorteNoturna;
const corRamiel = '#38bdf8';
const corRamielSec = '#8ec7ff';

const ramielDados = {
  tag: '✦ A MONTANHA SAGRADA • CORTE NOTURNA ✦',
  titulo: 'RAMIEL',
  paragrafos: [
    'Ramiel é a montanha sagrada dos illyrianos, erguida nas Montanhas Illyrianas da Corte Noturna. Rodeada de florestas de coníferas e ravinas, a área permanece fechada durante a maior parte do ano, para que ninguém possa estudá-la antes do Rito. No topo ergue-se um monólito de ónix, cuja origem ninguém conhece.',
    'A montanha guarda a memória de Enalius, um jovem guerreiro illyriano de uma guerra antiga contra os Seres Ancestrais, muito anterior à Corte Noturna de hoje. Segundo a lenda, ele segurou o Passo durante três dias para que os seus aliados chegassem ao monte, e morreu ali. O trecho mais difícil do caminho até ao cume leva o seu nome: o Passo de Enalius.',
    'Diz-se que criaturas monstruosas que sobreviveram a essa guerra ainda vagueiam pela montanha em noites sem lua.',
  ],
};

const ritoDados = {
  tag: '✦ A PROVA DOS GUERREIROS ILLYRIANOS ✦',
  titulo: 'O RITO DE SANGUE',
  intro: 'O Rito de Sangue é a cerimónia em que um aprendiz illyriano se torna um guerreiro de verdade. É realizado todos os anos, no início da primavera, quando as estrelas sagradas se erguem sobre Ramiel, em honra da última resistência de Enalius.',
  regrasTitulo: 'As Regras',
  regras: [
    'Centenas de aprendizes participam, e os que vêm do mesmo acampamento são separados no início.',
    'As asas são atadas, e ninguém leva armas, magia ou sifões, apenas a roupa do corpo.',
    'Têm uma semana para chegar a Ramiel, escalar a montanha à mão e tocar o monólito de ónix no topo.',
    'Qualquer interferência de fora é considerada inaceitável.',
    'É preciso sobreviver às intempéries, às criaturas da montanha e uns aos outros: muitos acabam por se matar, e velhas rixas são resolvidas ali.',
  ],
  niveisTitulo: 'Os Níveis do Rito',
  niveisIntro: 'Os guerreiros recebem o nome de estrelas sagradas, conforme até onde conseguiram chegar.',
  niveis: [
    { nome: 'ARKTOSIAN', cor: '#94a3b8', texto: 'Sobreviveu ao Rito, mas nunca chegou à montanha.' },
    { nome: 'ORISTIAN', cor: '#38bdf8', texto: 'Chegou à montanha, mas não alcançou o topo.' },
    { nome: 'CARYNTHIAN', cor: '#e9c46a', texto: 'Chegou ao cume e tocou o monólito de ónix. São considerados guerreiros de elite.' },
  ],
  valquiriasTitulo: 'O Rito em Corte de Chamas Prateadas',
  valquiriasTexto: [
    'Nesta, Gwyn e Emerie são raptadas e lançadas no Rito por guerreiros que queriam puni-las por se declararem guerreiras. As três sobreviveram.',
    'Emerie e Gwyn alcançaram o monólito e tornaram-se Carynthian. Nesta tornou-se Oristian: ficou para trás a segurar o Passo de Enalius para que as amigas chegassem ao topo, espelhando a lenda do guerreiro que deu nome ao lugar.',
    'Rhysand, Cassian e Azriel também estiveram no Rito naquele ano e sobreviveram juntos.',
  ],
};

const chavesCortes = ['primaveril', 'noturna', 'estival', 'diurna', 'outonal', 'invernal', 'crepuscular'];

export function UniversoCortes({ onNavigate }) {
  const [corteAtiva, setCorteAtiva] = useState('primaveril');
  const dados = cortesDados[corteAtiva];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: '#02060d',
        color: '#f3e8ff',
        fontFamily: "'Cormorant Garamond', serif",
        boxSizing: 'border-box',
        overflowY: 'auto',
        overflowX: 'hidden',
        zIndex: 100,
      }}
    >
      {/* PRIMEIRA SECÇÃO */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          background: dados.fundoImagem 
            ? `url(${dados.fundoImagem}) center/cover no-repeat` 
            : dados.fundoPagina,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          padding: '32px 64px',
        }}
      >
        <header style={{ position: 'relative', zIndex: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => onNavigate?.('welcome')}>
          </div>

          <nav style={{ display: 'flex', gap: '32px', fontSize: '12px', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#ffffff', fontFamily: "'Cinzel', serif", fontWeight: '700', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 20px rgba(0,0,0,0.8)' }}>
            {chavesCortes.map((key) => {
              const item = cortesDados[key];
              const ativo = corteAtiva === key;
              return (
                <span
                  key={key}
                  onClick={() => setCorteAtiva(key)}
                  style={{
                    cursor: 'pointer',
                    color: ativo ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    borderBottom: ativo ? `2px solid ${dados.corPrimaria}` : 'none',
                    paddingBottom: '2px',
                    transition: 'all 0.3s',
                    textShadow: '0 2px 10px rgba(0,0,0,0.95)',
                  }}
                >
                  {item.nomeMenu}
                </span>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span 
              onClick={() => onNavigate?.('welcome')} 
              style={{ fontSize: '13px', letterSpacing: '2px', color: '#ffffff', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.7)', paddingBottom: '2px', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
            >
              Início
            </span>
          </div>
        </header>

        <main style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div
            key={corteAtiva + '-hero'}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: dados.corSecundaria, marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 0 15px rgba(232, 121, 249, 0.8), 0 2px 10px rgba(0,0,0,0.95)' }}>
              ✦ {dados.subtitulo} ✦
            </div>

            <h1
              style={{
                fontSize: 'clamp(50px, 7vw, 84px)',
                fontWeight: '700',
                letterSpacing: '6px',
                margin: '0 0 20px 0',
                lineHeight: '1.05',
                color: '#ffffff',
                fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
                textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px ' + dados.corPrimaria,
              }}
            >
              {dados.nomeCorteGigante}
            </h1>

            <p style={{ fontSize: '17px', lineHeight: '1.7', color: '#ffffff', maxWidth: '750px', margin: '0 auto 20px auto', letterSpacing: '0.6px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', textShadow: '0 2px 12px rgba(0,0,0,0.98), 0 0 15px rgba(0,0,0,0.9)' }}>
              {dados.descricaoResumida}
            </p>

            <div style={{ fontSize: '15px', color: dados.corSecundaria, fontFamily: "'Cinzel', serif", fontStyle: 'italic', fontWeight: '700', textShadow: '0 0 15px rgba(232, 121, 249, 0.9), 0 2px 10px rgba(0,0,0,0.95)' }}>
              ✦ {dados.poder}
            </div>
          </motion.div>
        </main>

        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', paddingBottom: '10px' }}>
          <span style={{ fontSize: '12px', letterSpacing: '2.5px', color: '#ffffff', fontStyle: 'italic', fontFamily: "'Cinzel', serif", textShadow: '0 2px 12px rgba(0,0,0,0.98)', fontWeight: '600' }}>
            ↓ Role para baixo para ler mais sobre a corte
          </span>
        </div>
      </div>

      {/* SEGUNDA SECÇÃO */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          width: '100%',
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #02060d 0%, #050b14 100%)',
          padding: '80px 64px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontFamily: "'Cinzel', serif", color: dados.corSecundaria, letterSpacing: '4px', marginBottom: '80px', textShadow: `0 0 20px ${dados.corPrimaria}66` }}>
          — LORE & DOMÍNIO DA {dados.nomeCorteGigante} —
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', width: '100%', maxWidth: '1200px', gap: '40px', position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaTopoTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: '#ffffff', fontStyle: 'italic', marginBottom: '16px', display: 'block', letterSpacing: '1px' }}>
              ({dados.graoSenhorNome})
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.caixaTopoTexto}
            </p>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '90px', color: dados.corSecundaria, fontSize: '24px', opacity: 0.6 }}>
            →
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaBaixoTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.caixaBaixoTexto}
            </p>
          </motion.div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '90px', color: dados.corSecundaria, fontSize: '24px', opacity: 0.6 }}>
            →
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '18px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.conteudoExtraTitulo}
            </h3>
            <span style={{ fontSize: '13px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.8', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.conteudoExtraTexto}
            </p>
          </motion.div>
        </div>

        <footer style={{ width: '100%', maxWidth: '1100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '100px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '12px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(216, 180, 254, 0.6)' }}>
            • {dados.nomeCorteGigante} •
          </div>
        </footer>
      </div>

      {/* SECÇÃO DA HISTÓRIA DA CORTE (rola com o texto) */}
      <div
        key={corteAtiva + '-historia'}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          overflow: 'hidden',
          boxSizing: 'border-box',
          padding: '100px 64px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#02060d',
        }}
      >
        {/* Fundo da corte como <img> (funciona com qualquer nome de arquivo) */}
        {dados.fundoImagem && (
          <img
            src={dados.fundoImagem}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(6px) saturate(1.15) brightness(0.55)',
              transform: 'scale(1.08)',
              pointerEvents: 'none',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 40%, ${dados.corPrimaria}22 0%, transparent 65%), linear-gradient(180deg, #050b14 0%, rgba(2, 6, 13, 0.55) 18%, rgba(2, 6, 13, 0.55) 82%, #050b14 100%)`,
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '860px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '32px', fontFamily: "'Cinzel', serif", color: dados.corSecundaria, letterSpacing: '4px', margin: '0 0 56px 0', textShadow: `0 0 20px ${dados.corPrimaria}66, 0 2px 10px rgba(0,0,0,0.95)` }}>
            — A HISTÓRIA DA {dados.nomeCorteGigante} —
          </h2>

          {dados.historiaParagrafos?.map((par, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              style={{
                marginBottom: '26px',
                padding: '28px 34px',
                background: 'rgba(8, 3, 18, 0.62)',
                backdropFilter: 'blur(12px)',
                border: `1px solid ${dados.corPrimaria}55`,
                borderRadius: '16px',
                boxShadow: `0 12px 40px rgba(0,0,0,0.55), 0 0 30px ${dados.corPrimaria}22`,
                fontSize: '20px',
                lineHeight: '1.85',
                fontWeight: '600',
                color: '#ffffff',
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              {par}
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECÇÃO DOS TERRITÓRIOS DA CORTE */}
      <div
        key={corteAtiva + '-territorios'}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #050b14 0%, #02060d 100%)',
          padding: '100px 64px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h2 style={{ textAlign: 'center', fontSize: '32px', fontFamily: "'Cinzel', serif", color: dados.corSecundaria, letterSpacing: '4px', margin: '0 0 64px 0', textShadow: `0 0 20px ${dados.corPrimaria}66` }}>
          — TERRITÓRIOS DA {dados.nomeCorteGigante} —
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px', width: '100%', maxWidth: '1200px' }}>
          {dados.territorios?.map((t, i) => (
            <motion.div
              key={t.nome}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
              style={{
                padding: '30px 28px',
                boxSizing: 'border-box',
                background: `radial-gradient(circle at 50% 0%, ${dados.corPrimaria}1f 0%, rgba(8, 3, 18, 0.7) 70%)`,
                border: `1px solid ${dados.corPrimaria}55`,
                borderRadius: '16px',
                boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 28px ${dados.corPrimaria}22`,
              }}
            >
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: '12px', letterSpacing: '4px', color: dados.corPrimaria, marginBottom: '10px' }}>
                {numeraisRomanos[i]}
              </div>
              <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '19px', letterSpacing: '2px', color: dados.corSecundaria, textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
                {t.nome}
              </h3>
              <p style={{ margin: 0, fontSize: '17px', lineHeight: '1.75', color: 'rgba(243, 232, 255, 0.92)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
                {t.texto}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* TERCEIRA SECÇÃO (SE APLICÁVEL) */}
      {corteAtiva === 'primaveril' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100vh',
            background: `url('/assets/LagodasEstrelas.jpg') center/cover no-repeat`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxSizing: 'border-box',
            padding: '32px 64px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1000px' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: '#fde047', marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 2px 15px rgba(0,0,0,0.95), 0 0 25px rgba(0,0,0,0.8)' }}>
              ✦ SANTUÁRIO SECRETO • CORTE PRIMAVERIL ✦
            </div>
            <h2 style={{ fontSize: 'clamp(45px, 6vw, 76px)', fontWeight: '700', letterSpacing: '5px', margin: '0', lineHeight: '1.1', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px #38bdf8' }}>
              LAGO DAS ESTRELAS
            </h2>
          </motion.div>
        </div>
      )}

      {corteAtiva === 'noturna' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100vh',
            background: `url('/assets/CasadoVento.jpg') center/cover no-repeat`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxSizing: 'border-box',
            padding: '32px 64px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1000px' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: '#e879f9', marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 2px 15px rgba(0,0,0,0.95), 0 0 25px rgba(0,0,0,0.8)' }}>
              ✦ A CASA DO VENTO • CORTE NOTURNA ✦
            </div>
            <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: '700', letterSpacing: '5px', margin: '0', lineHeight: '1.1', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: '0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 20px #38bdf8' }}>
              CASA DO VENTO
            </h2>
          </motion.div>
        </div>
      )}
      {/* RAMIEL: A MONTANHA SAGRADA (só na Corte Noturna) */}
      {corteAtiva === 'noturna' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            minHeight: '100vh',
            overflow: 'hidden',
            boxSizing: 'border-box',
            padding: '100px 64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#02060d',
          }}
        >
          <img
            src={fundoRamiel}
            alt=""
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(5px) saturate(1.1) brightness(0.5)', transform: 'scale(1.08)', pointerEvents: 'none' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 35%, ${corRamiel}2a 0%, transparent 65%), linear-gradient(180deg, #02060d 0%, rgba(2, 6, 13, 0.5) 20%, rgba(2, 6, 13, 0.6) 80%, #02060d 100%)`,
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '860px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              style={{ textAlign: 'center', marginBottom: '48px' }}
            >
              <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: corRamielSec, marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 2px 15px rgba(0,0,0,0.95)' }}>
                {ramielDados.tag}
              </div>
              <h2 style={{ fontSize: 'clamp(50px, 7vw, 84px)', fontWeight: '700', letterSpacing: '8px', margin: 0, lineHeight: '1.05', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: `0 4px 30px rgba(0,0,0,0.98), 0 0 60px rgba(0,0,0,0.9), 0 0 24px ${corRamiel}` }}>
                {ramielDados.titulo}
              </h2>
            </motion.div>

            {ramielDados.paragrafos.map((par, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  marginBottom: '24px',
                  padding: '28px 34px',
                  background: 'rgba(8, 3, 18, 0.62)',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${corRamiel}55`,
                  borderRadius: '16px',
                  boxShadow: `0 12px 40px rgba(0,0,0,0.55), 0 0 30px ${corRamiel}22`,
                  fontSize: '20px',
                  lineHeight: '1.85',
                  fontWeight: '600',
                  color: '#ffffff',
                  textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                }}
              >
                {par}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* O RITO DE SANGUE (só na Corte Noturna) */}
      {corteAtiva === 'noturna' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            minHeight: '100vh',
            boxSizing: 'border-box',
            padding: '100px 64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'linear-gradient(to bottom, #02060d 0%, #050b14 50%, #02060d 100%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', maxWidth: '860px', marginBottom: '56px' }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', color: corRamielSec, marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif" }}>
              {ritoDados.tag}
            </div>
            <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: '700', letterSpacing: '6px', margin: '0 0 28px 0', lineHeight: '1.1', color: '#ffffff', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", textShadow: `0 0 24px ${corRamiel}` }}>
              {ritoDados.titulo}
            </h2>
            <p style={{ margin: 0, fontSize: '20px', lineHeight: '1.85', fontWeight: '600', color: 'rgba(243, 232, 255, 0.95)' }}>
              {ritoDados.intro}
            </p>
          </motion.div>

          {/* REGRAS */}
          <h3 style={{ textAlign: 'center', fontFamily: "'Cinzel', serif", fontSize: '24px', letterSpacing: '4px', color: corRamielSec, margin: '0 0 28px 0', textShadow: `0 0 16px ${corRamiel}66` }}>
            — {ritoDados.regrasTitulo.toUpperCase()} —
          </h3>
          <div style={{ width: '100%', maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '72px' }}>
            {ritoDados.regras.map((regra, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                viewport={{ once: true, amount: 0.4 }}
                style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', padding: '18px 24px', background: 'rgba(8, 3, 18, 0.6)', border: `1px solid ${corRamiel}44`, borderRadius: '14px' }}
              >
                <span style={{ flexShrink: 0, fontFamily: "'Cinzel', serif", fontSize: '22px', fontWeight: '700', color: corRamiel, minWidth: '30px' }}>
                  {i + 1}
                </span>
                <span style={{ fontSize: '19px', lineHeight: '1.7', fontWeight: '600', color: '#ffffff' }}>{regra}</span>
              </motion.div>
            ))}
          </div>

          {/* NÍVEIS */}
          <h3 style={{ textAlign: 'center', fontFamily: "'Cinzel', serif", fontSize: '24px', letterSpacing: '4px', color: corRamielSec, margin: '0 0 12px 0', textShadow: `0 0 16px ${corRamiel}66` }}>
            — {ritoDados.niveisTitulo.toUpperCase()} —
          </h3>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 0 36px 0', fontSize: '18px', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.85)' }}>
            {ritoDados.niveisIntro}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px', width: '100%', maxWidth: '1100px', marginBottom: '72px' }}>
            {ritoDados.niveis.map((nivel, i) => (
              <motion.div
                key={nivel.nome}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, amount: 0.2 }}
                style={{
                  padding: '32px 28px',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                  background: `radial-gradient(circle at 50% 0%, ${nivel.cor}26 0%, rgba(8, 3, 18, 0.75) 70%)`,
                  border: `1.5px solid ${nivel.cor}88`,
                  borderRadius: '16px',
                  boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 30px ${nivel.cor}33`,
                }}
              >
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '12px', letterSpacing: '4px', color: nivel.cor, marginBottom: '10px' }}>
                  NÍVEL {numeraisRomanos[i]}
                </div>
                <h4 style={{ margin: '0 0 16px 0', fontFamily: "'Cinzel', serif", fontSize: '24px', letterSpacing: '3px', color: '#ffffff', textShadow: `0 0 18px ${nivel.cor}` }}>
                  {nivel.nome}
                </h4>
                <p style={{ margin: 0, fontSize: '18px', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.92)' }}>{nivel.texto}</p>
              </motion.div>
            ))}
          </div>

          {/* O RITO NO LIVRO DA NESTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            style={{
              width: '100%',
              maxWidth: '860px',
              boxSizing: 'border-box',
              padding: '34px 38px',
              background: 'rgba(8, 3, 18, 0.65)',
              backdropFilter: 'blur(12px)',
              border: `1.5px solid ${corRamiel}66`,
              borderRadius: '18px',
              boxShadow: `0 16px 50px rgba(0,0,0,0.6), 0 0 36px ${corRamiel}33`,
            }}
          >
            <h3 style={{ margin: '0 0 18px 0', fontFamily: "'Cinzel', serif", fontSize: '20px', letterSpacing: '3px', color: corRamielSec, textShadow: `0 0 14px ${corRamiel}66` }}>
              ✦ {ritoDados.valquiriasTitulo.toUpperCase()}
            </h3>
            {ritoDados.valquiriasTexto.map((par, i) => (
              <p key={i} style={{ margin: i === ritoDados.valquiriasTexto.length - 1 ? 0 : '0 0 16px 0', fontSize: '19px', lineHeight: '1.8', fontWeight: '600', color: '#ffffff' }}>
                {par}
              </p>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}