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
      'Estendida logo acima da antiga Muralha que dividia Prythian do território mortal — e fazendo divisa com as Cortes Estival e Outonal —, a Corte Primaveril desconhece a chegada do inverno. Longe do formato de grandes cidades cercadas de pedra, seu mapa mistura campos abertos, bosques fechados, águas claras e um povoado vizinho à mansão cercada por jardins e roseiras de onde governa Tamlin. Ali também se celebra o Calanmai, cerimônia ancestral voltada a renovar o vigor mágico do solo na virada da estação.',
      'Quase meio século antes de Feyre Archeron cruzar a fronteira, Tamlin negou os avanços de Amarantha e viu todo o seu território pagar o preço: em pleno baile, máscaras grudaram no rosto dos habitantes e boa parte da magia da corte ficou travada. A quebra só veio quando Feyre — conduzida à propriedade depois de matar o sentinela Andras em forma de lobo — superou os desafios Sob a Montanha e devolveu a liberdade a Prythian.',
      'O alívio durou pouco. A influência de Ianthe, o fechamento rígido de Tamlin e o acordo perigoso com Hybern abriram espaço para Feyre desmontar a confiança interna da corte por dentro, afastando guardas e moradores. Quando Hybern partiu a Muralha e o conflito atravessou a região, a Corte Primaveril terminou vazia e marcada pela destruição, deixando a mansão deserta e Tamlin sozinho em meio a espinhos e silêncio.',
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
      'Maior território de Prythian e situada no extremo norte do mapa, a Corte Noturna carrega entre as demais cortes a fama de um lugar sombrio, frio e implacável. Essa imagem não nasceu por acaso: durante séculos, o que o restante do mundo enxergava era a Corte dos Pesadelos, instalada na Cidade Escavada, onde lordes cruéis como Keir governavam pela intimidação. Foi justamente essa reputação que permitiu ao Grão-Senhor Rhysand manter em segredo absoluto o verdadeiro coração de sua terra: Velaris, a Cidade da Luz Estelar, protegida por encantamentos antigos que a esconderam até durante os quarenta e nove anos de cativeiro Sob a Montanha.',
      'Além de Velaris e da Cidade Escavada, o território abriga as montanhas geladas de Illyria, lar dos guerreiros alados que formam a principal força militar da corte e onde se ergue a montanha sagrada de Ramiel. Ao lado do Círculo Íntimo — Amren, Morrigan, Cassian e Azriel — e de Feyre Archeron, que se tornou a primeira Grã-Senhora de Prythian, Rhysand conduziu a defesa de Velaris contra a invasão de Hybern e levou a corte à linha de frente da guerra.',
      'Depois da vitória e da queda da Muralha, a Corte Noturna deixou de viver totalmente escondida e passou a se reconstruir à vista das demais potências. Enquanto Velaris retoma sua rotina de arte, música e acolhimento, mudanças profundas avançam dentro das próprias fronteiras: os illyrianos enfrentam lentas reformas contra tradições opressivas e, na Casa do Vento, Nestha, Gwyn e Emerie reacendem a antiga ordem das Valquírias.',
    ],
    territorios: [
      { nome: 'Velaris, a Cidade Starlight', texto: 'A cidade escondida por feitiços, conhecida pela arte, pela cultura e pela vida pacífica. É o coração secreto da corte e o lar do Círculo Íntimo.' },
      { nome: 'A Cidade Escavada', texto: 'Também chamada Corte dos Pesadelos, é a cidade esculpida na montanha, associada à escuridão e às disputas de poder.' },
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
      'Voltada para o mar aberto na porção oeste de Prythian, a Corte Estival abriga quatro cidades e gira em torno de Adriata, porto desenhado sobre uma baía curva onde pontes, pedra clara e telhados avermelhados conduzem ao palácio situado em uma ilha alta. Quem vive ali costuma trazer pele escura, fios brancos ou prateados e vestes leves, além de manter tradições singulares — entre elas os rubis de sangue, enviados para marcar quem traiu a hospitalidade local como alvo oficial.',
      'Nos anos em que Amarantha manteve Prythian sob jugo em Sob a Montanha, a corte se juntou às Cortes Diurna e Invernal na revolta aberta e sentiu o peso da retaliação. O antigo governante, Nostrus, caiu junto de seus sucessores diretos, deixando trechos de Adriata em ruínas. Depois que a tirana foi derrotada, o manto passou a Tarquin, antes comandante da frota naval, que passou a reerguer o litoral com a proposta de aproximar Grão-Feéricos e Feéricos Inferiores em pé de igualdade.',
      'Essa disposição franca sofreu um golpe quando Feyre, Rhysand e Amren aproveitaram a visita a Adriata para retirar a metade do Livro dos Sopros escondida em um santuário tomado pela maré. Ainda assim, quando Hybern avançou contra a costa e apenas a Corte Noturna apareceu para defender a cidade, Tarquin anulou os rubis de sangue, firmou aliança para o conflito e abriu espaço em seu território para receber moradores deslocados da Corte Primaveril.',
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
      'Estendida no lado leste de Prythian, entre a Corte Noturna acima e a Corte Crepuscular abaixo, a Corte Diurna faz parte das três Cortes Solares. Marcada pela luz em tons de dourado, amarelo e azul suave, construiu sua fama como o maior arquivo de estudo arcano da região: ao longo de eras, sábios locais reuniram fórmulas e tratados em perto de mil bibliotecas, além de se destacarem na criação de engenhocas e mecanismos. Suas terras também são o único refúgio conhecido dos pégasos.',
      'Nos anos em que Amarantha subjugou Prythian Sob a Montanha, o território marchou junto das Cortes Estival e Invernal na revolta aberta e sentiu o troco da tirana. O governante anterior teve a magia drenada e foi morto, enquanto parte expressiva das bibliotecas acabou pilhada e queimada. Hoje guiada por Helion, o Quebrador de Feitiços — habitual em trajes brancos e dourados e ainda alheio ao fato de ser o pai de sangue de Lucien Vanserra —, a corte recuperou seu vigor, somou forças na guerra contra Hybern e mobilizou seus estudiosos até mesmo na busca por respostas para o parto arriscado de Feyre.',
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
      'Encostada nas Cortes Primaveril, Estival e Invernal, a Corte Outonal chama atenção à primeira vista pelos bosques em tons de ferrugem, mel e ouro velho, cercados por plantações onde Feéricos Inferiores trabalham por pouco. Sob o brilho das folhas, porém, opera uma estrutura severa e cheia de disputas, comandada a partir da Casa na Floresta — residência ampla encaixada entre troncos e paredões de rocha, cortada por passagens subterrâneas e rondas contínuas — por Beron Vanserra, o mais velho e duro dos sete Grão-Senhores.',
      'Na casa governante, ninguém baixa a guarda. Beron e a Senhora da Corte Outonal criaram sete filhos, do primogênito Eris ao caçula Lucien — na verdade, filho de sangue de Helion, da Corte Diurna. Depois que Beron decretou a morte da Feérica Inferior Jesminda diante de Lucien, o rapaz abriu mão do lugar na corte e partiu rumo à Corte Primaveril; alcançado por três irmãos na divisa, escapou graças ao alerta silencioso de Eris e ao socorro de Tamlin. Séculos antes, o compromisso arranjado entre Eris e Morrigan também havia acabado em violência na mesma fronteira.',
      'Superados os quase cinquenta anos de submissão a Amarantha Sob a Montanha, a Corte Outonal só levou soldados contra Hybern depois de forte pressão sobre Beron. Enquanto o patriarca mira territórios vizinhos fragilizados para estender seu domínio, Eris mantém a pose distante em público e negocia nas sombras com a Corte Noturna para tirar o pai do trono e transformar a corte por dentro.',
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
      'Estendida pela porção norte de Prythian — logo abaixo da Corte Noturna e fazendo divisa com as Cortes Outonal e Diurna —, a Corte Invernal vive coberta por montanhas nevadas, lagos gelados e salões esculpidos em gelo e pedra clara. Seu povo carrega pele alva, cabelos prateados ou brancos como a neve e uma ligação profunda com o frio extremo, marchando em tempos de guerra acompanhado por enormes ursos brancos de batalha.',
      'Durante o reinado de terror de Amarantha Sob a Montanha, a Corte Invernal foi uma das três cortes que ousaram se rebelar — ao lado das Cortes Estival e Diurna — e sofreu uma retaliação brutal. O antigo Grão-Senhor foi executado, a magia recaiu sobre seu sucessor, Kallias, e a tirana massacrou dezenas de crianças feéricas da corte por pura crueldade. Antes de ficar preso sem poderes Sob a Montanha por quarenta e nove anos, Kallias conseguiu avisar sua amiga de infância e amor secreto, Viviane, confiando a ela a missão de esconder e proteger os sobreviventes no gelo.',
      'Quando Amarantha caiu e Kallias voltou livre para o norte, ele se declarou a Viviane, casou-se com ela pouco depois e viu o laço de parceria se firmar entre os dois — fazendo dela a primeira Grã-Senhora reconhecida no território invernal (embora de forma distinta da coroação oficial de Feyre na Corte Noturna). Mais tarde, a Corte Invernal sediou o sangrento confronto contra as tropas de Hybern nas terras geladas e lutou firme até a vitória final, iniciando uma nova era de reconstrução e esperança enquanto Kallias e Viviane aguardam seu primeiro filho.',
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
      'Localizada na porção sudeste de Prythian — entre a Corte Diurna ao norte e a região do Meio e da Corte Outonal a oeste —, a Corte Crepuscular integra o grupo das três Cortes Solares e vive envolta pela luz suave do amanhecer, em tons de rosa, lavanda, dourado e âmbar. Reconhecida em todo o mundo feérico pela excelência em medicina, pesquisa, engenharia e alquimia, abriga os mais renomados curandeiros e inventores do continente — entre eles Nuan, criadora do antídoto contra o veneno de freixo e da engenhoca mecânica que devolveu a visão a Lucien Vanserra.',
      'Governada pelo Grão-Senhor Thesan, a corte mantém um perfil diplomático, sereno e voltado ao cuidado com seu povo e ao avanço do conhecimento. Sua principal força militar é a legião aérea dos Peregryns — guerreiros feéricos dotados de grandes asas emplumadas com tons tropicais e armaduras douradas, liderados pelo capitão da guarda e companheiro de Thesan. Durante os quase cinquenta anos sob o jugo de Amarantha Sob a Montanha, Thesan escondeu esse romance para proteger o amado da crueldade da tirana, que chegou a mutilar asas de vários Peregryns apenas por perversidade.',
      'Após a derrota de Amarantha, a Corte Crepuscular assumiu um papel decisivo de ponte neutra entre cortes historicamente rivais. Foi em seu território que Thesan sediou a histórica reunião dos sete Grão-Senhores para formar uma frente unida contra Hybern, compartilhando o antídoto contra o veneno de freixo e enviando tanto seus curandeiros quanto a legião dos Peregryns para lutar na linha de frente até a vitória final.',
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
    'Erguida entre as cordilheiras geladas de Illyria, no coração da Corte Noturna, Ramiel representa o ponto mais reverenciado da cultura illyriana. Sua silhueta aparece gravada no brasão oficial da corte sob o brilho de três estrelas — Arktos, Carynth e Oristes —, astros que só surgem alinhados sobre o pico durante uma única semana por ano.',
    'No cume da montanha repousa um antigo monólito de ônix, guardado por encantamentos primordiais que transportam instantaneamente para longe qualquer pessoa que encoste a mão na pedra. A devoção ao lugar nasceu nos tempos antigos com Enalius, o primeiro grande guerreiro de seu povo, lembrado por defender sozinho a passagem estreita que carrega seu nome em uma das três trilhas íngremes que conduzem ao topo.',
    'Diz-se que criaturas monstruosas que sobreviveram a essa guerra ainda vagueiam pela montanha em noites sem lua.',
  ],
};

const ritoDados = {
  tag: '✦ A PROVA DOS GUERREIROS ILLYRIANOS ✦',
  titulo: 'O RITO DE SANGUE',
  intro: 'Realizado todo início de primavera durante os sete dias em que as três estrelas iluminam Ramiel, o Rito de Sangue é a provação que transforma aprendizes illyrianos em guerreiros oficiais. Os participantes são deixados em pontos isolados das florestas e encostas ao redor do monte sob regras implacáveis: ',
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
  valquiriasTitulo: 'O Rito',
  valquiriasTexto: [
    'Cerca de quinhentos anos antes da guerra contra Hybern, Rhysand, Cassian e Azriel venceram o desafio juntos até o topo. Gerações depois, em Corte de Chamas Prateadas, Nestha, Gwyneth e Emerie foram jogadas na prova e entraram para a história: enquanto Nestha segurou os perseguidores na Passagem de Enalius, Gwyn e Emerie alcançaram o monólito no cume, selando o retorno das Valquírias.',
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

          <nav style={{ display: 'flex', gap: '32px', fontSize: '14px', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#ffffff', fontFamily: "'Cinzel', serif", fontWeight: '700', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 20px rgba(0,0,0,0.8)' }}>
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
              style={{ fontSize: '14px', letterSpacing: '2px', color: '#ffffff', cursor: 'pointer', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', fontWeight: '700', borderBottom: '1px solid rgba(255, 255, 255, 0.7)', paddingBottom: '2px', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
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
            <div style={{ fontSize: '15px', letterSpacing: '6px', textTransform: 'uppercase', color: dados.corSecundaria, marginBottom: '16px', fontWeight: '700', fontFamily: "'Cinzel', serif", textShadow: '0 0 15px rgba(232, 121, 249, 0.8), 0 2px 10px rgba(0,0,0,0.95)' }}>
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

            <p style={{ fontSize: '20px', lineHeight: '1.7', color: '#ffffff', maxWidth: '750px', margin: '0 auto 20px auto', letterSpacing: '0.6px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', textShadow: '0 2px 12px rgba(0,0,0,0.98), 0 0 15px rgba(0,0,0,0.9)' }}>
              {dados.descricaoResumida}
            </p>

            <div style={{ fontSize: '17px', color: dados.corSecundaria, fontFamily: "'Cinzel', serif", fontStyle: 'italic', fontWeight: '700', textShadow: '0 0 15px rgba(232, 121, 249, 0.9), 0 2px 10px rgba(0,0,0,0.95)' }}>
              ✦ {dados.poder}
            </div>
          </motion.div>
        </main>

        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', paddingBottom: '10px' }}>
          <span style={{ fontSize: '14px', letterSpacing: '2.5px', color: '#ffffff', fontStyle: 'italic', fontFamily: "'Cinzel', serif", textShadow: '0 2px 12px rgba(0,0,0,0.98)', fontWeight: '600' }}>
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
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '21px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaTopoTitulo}
            </h3>
            <span style={{ fontSize: '16px', fontFamily: "'Cinzel', serif", color: '#ffffff', fontStyle: 'italic', marginBottom: '16px', display: 'block', letterSpacing: '1px' }}>
              ({dados.graoSenhorNome})
            </span>
            <p style={{ margin: 0, fontSize: '19px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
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
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '21px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.caixaBaixoTitulo}
            </h3>
            <span style={{ fontSize: '16px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '19px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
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
            <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '21px', color: dados.corSecundaria, letterSpacing: '2px', textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
              {dados.conteudoExtraTitulo}
            </h3>
            <span style={{ fontSize: '16px', fontFamily: "'Cinzel', serif", color: 'transparent', marginBottom: '16px', display: 'block' }}>
              &nbsp;
            </span>
            <p style={{ margin: 0, fontSize: '19px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
              {dados.conteudoExtraTexto}
            </p>
          </motion.div>
        </div>

        <footer style={{ width: '100%', maxWidth: '1100px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '100px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '14px', letterSpacing: '2px', fontFamily: "'Cinzel', serif", color: 'rgba(216, 180, 254, 0.6)' }}>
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
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: '14px', letterSpacing: '4px', color: dados.corPrimaria, marginBottom: '10px' }}>
                {numeraisRomanos[i]}
              </div>
              <h3 style={{ margin: '0 0 14px 0', fontFamily: "'Cinzel', serif", fontSize: '19px', letterSpacing: '2px', color: dados.corSecundaria, textShadow: `0 0 12px ${dados.corSecundaria}88` }}>
                {t.nome}
              </h3>
              <p style={{ margin: 0, fontSize: '19px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.92)', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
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
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 0 36px 0', fontSize: '20px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.85)' }}>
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
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '14px', letterSpacing: '4px', color: nivel.cor, marginBottom: '10px' }}>
                  NÍVEL {numeraisRomanos[i]}
                </div>
                <h4 style={{ margin: '0 0 16px 0', fontFamily: "'Cinzel', serif", fontSize: '24px', letterSpacing: '3px', color: '#ffffff', textShadow: `0 0 18px ${nivel.cor}` }}>
                  {nivel.nome}
                </h4>
                <p style={{ margin: 0, fontSize: '19px', fontFamily: "'Cormorant Garamond', serif", fontWeight: '600', lineHeight: '1.7', color: 'rgba(243, 232, 255, 0.92)' }}>{nivel.texto}</p>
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