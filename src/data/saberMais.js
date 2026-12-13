// Textos do botão "Saber mais" de cada personagem (mini biografia).
// A chave é o mesmo "id" usado em personagensData (PersonagensPrythian.jsx).
// historia = lista de parágrafos sobre o personagem
// pontosfortes     = lista de pontosfortes marcantes
// falas    = lista de frases em destaque (escritas em paráfrase, não são citações literais dos livros)

export const SABER_MAIS = {
  nestha: {
    historia: [
      'Primogênita das irmãs Archeron, Nestha nasceu humana e foi a criatura de sua mãe. Orgulhosa, implacável e de língua afiada, está sempre disposta a enfrentar o mundo para proteger, com unhas e garras, aqueles que ama. Foi arrancada da vida mortal quando o Rei de Hybern a lançou no Caldeirão junto com sua irmã Elain, emergindo de lá como Grã-Feérica — carregando um poder antigo e perigoso que tomou para si.',
      'Depois da guerra, a dor e a raiva quase a consumiram. Foi nos treinos com Cassian e Azriel na Casa do Vento, ao lado de Gwyn e Emerie — suas irmãs de coração entre as Valquírias —, que ela aprendeu a transformar esse peso em disciplina e força, dominando suas chamas prateadas e uma conexão rara com os Tesouros Antigos.',
    ],
    pontosfortes: [
      'Vontade Inquebrável: Sua teimosia e orgulho funcionam como uma armadura; quando decide algo, quase nada no mundo consegue dobrá-la (nem mesmo o próprio Caldeirão ou Grão-Senhores).',
      'Lealdade Feroz: Apesar da aparência fria, ela enfrenta qualquer perigo — inclusive monstros antigos ou exércitos inteiros — para salvar quem ama, como Elain, Feyre, Cassian, Gwyn e Emerie.',
      'Coragem para se Reconstruir: Seu maior ponto forte emocional é encarar os próprios traumas, pedir ajuda e transformar sua autodestruição em disciplina e irmandade.',
      'Resistência Extrema: Nestha sobreviveu ao temido Rito de Sangue (o brutal ritual de guerra illyriano) ao lado de Gwyn e Emerie, provando ter fôlego, resistência e determinação comparáveis aos dos guerreiros mais treinados de Prythian.',
    ],
    falas: [
      'Eu sou a rocha contra a qual o mar quebra. Nada pode me quebrar.',
      'Se tornou uma loba. Armou-se com dentes e garras invisíveis e aprendeu a atacar mais rápido, mais fundo, de forma mais letal.',
      'Não há nada quebrado para ser consertado. Eu vou me curar, mas farei isso do meu jeito',
    ],
    vulnerabilidades: [
      'Orgulho excessivo, tendência ao isolamento e comportamento autodestrutivo. Carrega traumas profundos que muitas vezes a fazem usar a frieza e palavras cortantes como escudo para afastar quem ama.',
    ],
     atosmarcantes: [
      'A Promessa ao Rei de Hybern: Antes emergir do Caldeirão, Nestha ergueu um dedo implacável em direção ao Rei de Hybern, selando uma promessa silenciosa de morte.',
      'Afronta a Tamlin: Durante um encontro inesperado na Corte Primaveril ao lado de Cassian, ela não hesitou em apontar o dedo para Tamlin, confrontando sem medo aquele que tratou sua irmã Feyre como posse.',
      'A Queda do Rei de Hybern: Cumprindo sua promessa na batalha final, ela decapitou o Rei de Hybern para proteger Elain e Cassian, encerrando o reinado de terror do tirano.',
      'A Senhora da Morte: Usando a Máscara, Nestha enfrentou o temido Kelpie, emergindo das águas sombrias com a cabeça decepada da criatura nas mãos — acompanhada por um exército de mortos esquecidos que responderam ao seu chamado.',
      'O Sacrifício pelos Tesouros Nefastos: No momento mais crítico, ela empunhou os três Tesouros juntos e entregou grande parte de seu poder de volta ao Caldeirão para salvar a vida de Feyre, Rhysand e Nyx.',
    ],
  },

  elain: {
    historia: [
      'A irmã mais gentil dos Archeron cresceu entre flores, receitas e sonhos de uma vida simples. Foi transformada em feérica pelo Caldeirão e, com a nova vida, veio o dom da vidência: visões involuntárias que lhe mostram fragmentos do futuro.',
      'Muitos a viram como a mais delicada das irmãs, mas Elain carrega uma coragem silenciosa. Em Velaris, cultiva jardins e, ao mesmo tempo, guarda visões que podem mudar o rumo de Prythian.',
    ],
    pontosfortes: [
      'Foi transformada pelo Caldeirão junto com Nestha, sobrevivendo ao cativeiro em Hybern.',
      'Despertou o dom da vidência, que lhe revela segredos e acontecimentos por vir.',
      'Tornou-se a alma dos jardins de Velaris, onde encontra paz e força.',
      'Mostrou, nos momentos decisivos, que a sua serenidade não é fraqueza.',
    ],
     vulnerabilidades: [
      '',
    ],
    falas: [
      'Acredita que enxergar a verdade exige coragem, mesmo quando ela dói.',
      'Mostra, sem alarde, que ser gentil também é uma forma de resistir.',
    ],

  },

  amarantha: {
    historia: [
      'General cruel do exército de Hybern durante a grande guerra há quinhentos anos, Amarantha carrega um ódio profundo e implacável pelos humanos desde que o guerreiro mortal Jurian torturou e assassinou sua irmã, Clythia — um crime pelo qual ela se vingou prendendo a alma dele em um anel e um olho por séculos.',
      'Séculos depois, disfarçada sob a máscara de uma emissária de paz, ela infiltrou-se em Prythian e deu início a um reinado de terror e manipulação que durou quase cinquenta anos. Em um baile ardiloso, enganou os sete Grão-Senhores com um feitiço de vinculação, roubando a maior parte de seus poderes e forçando-os a se ajoelhar sob seu domínio Sob a Montanha.',
      'Movida por uma obsessão doentia por Tamlin — que desprezou seus avanços na juventude —, Amarantha lançou uma maldição cruel sobre ele e toda a Corte Primaveril: condenou todos a usarem máscaras presas ao rosto e impôs que ele só poderia quebrar o feitiço se conquistasse o amor de uma humana que odiasse os feéricos e tivesse matado um deles por puro ódio.',
    ],
    pontosfortes: [
      'Controle de Criaturas Sombrias: Mantinha sob seu comando monstros terríveis de Prythian — como o Verme de Middengard, o Attor e o Naga — usando-os como ferramentas de tortura e execução.',
      'Mestre da Enganação: Amarantha não conquistou Prythian pela força bruta inicial, mas pela paciência e astúcia — fingindo ser uma emissária diplomática de Hybern por anos até baixar a guarda dos Grão-Senhores.',
      'Guerra Psicológica e Sadismo: Sabia identificar exatamente o ponto fraco emocional de suas vítimas, usando chantagem, humilhação pública e tortura (como fez com Rhysand e Clare Beddor) para manter cortes inteiras paralisadas pelo medo.',
      'Magia de Vinculação e Feitiçaria Antiga: Como uma Grã-Feérica de Hybern e general de confiança do Rei, ela dominava feitiços raros e complexos, capazes de aprisionar almas (como fez com Jurian) e restringir a magia dos sete Grão-Senhores simultaneamente.',
    ],
      vulnerabilidades: [
      'Arrogância extrema, impulsividade e uma obsessão doentia por Tamlin. Sua maior fraqueza era subestimar os humanos — uma falha que permitiu a Feyre decifrar seu enigma, quebrar seu feitiço e devolver os poderes roubados aos sete Grão-Senhores, deixando-a indefesa.',
    ],
     atosmarcantes: [
      'A Vingança Contra Jurian: Durante a guerra há quinhentos anos, após Jurian torturar e matar sua irmã Clythia, Amarantha o derrotou, o esquartejou e aprisionou sua alma consciente em um anel feito com seu dedo e seu próprio olho — mantendo-o vivo e testemunhando sua crueldade por séculos.',
      'O Massacre da Corte Estival e Invernal: Como punição às cortes que tentaram se rebelar contra seu domínio, ordenou a execução cruel de dezenas de feéricos — incluindo crianças da Corte Invernal — e submeteu Rhysand a décadas de abuso e controle Sob a Montanha.',
      'Os Três Desafios de Feyre: Para testar o amor de Feyre por Tamlin, submeteu a humana a três provas mortais Sob a Montanha — culminando no cruel terceiro desafio, em que forçou Feyre a esfaquear três feéricos inocentes (sendo o último o próprio Tamlin).',
    ],
    falas: [
      'Os humanos são criaturas tão frágeis e patéticas. Não sei como meus ancestrais tiveram problemas com eles.',
      'Há quem me procure a vida inteira, sem jamais me encontrar, E aqueles que beijo, mas vêm com pés ingratos me esmagar. Às vezes parece que favoreço a inteligência e a graça, Mas abençoo todos os que arriscam com audácia. Suave e doce minha égide costuma ser, Mas se desprezado, me torno uma fera difícil de abater. Pois embora cada um dos meus golpes seja poderoso, Quando mato, meu processo é vagaroso...',
    ],
  },

  tamlin: {
    historia: [
      'Grão-Senhor da Corte Primaveril, Tamlin é um metamorfo de força devastadora, ligado à terra e às suas fronteiras. Preso por uma máscara durante a maldição de Amarantha, viu em Feyre uma esperança que ia além da liberdade.',
      'Depois de Under-the-Mountain, o medo de perdê-la tornou-se controle. A sua proteção virou prisão, e Feyre acabou partindo. É a história de um protetor que precisou aprender onde o cuidado termina e a posse começa.',
    ],
    pontosfortes: [
      'Governou a Corte Primaveril e protegeu as suas fronteiras contra ameaças externas.',
      'Foi amaldiçoado por Amarantha e preso a uma máscara por décadas.',
      'Apaixonou-se por Feyre durante a maldição e lutou para libertá-la de Under-the-Mountain.',
      'Deixou que o medo e as manipulações de aliados perigosos o afastassem de quem amava.',
    ],
    falas: [
      'Dizia agir por proteção, mas não via que estava sufocando quem queria proteger.',
      'Sua história mostra que o amor não pode ser uma jaula.',
    ],
     vulnerabilidades: [
      '',
    ],
  },

  rhysand: {
    historia: [
      'Considerado o Grão-Senhor mais poderoso que já pisou em Prythian, Rhysand governa a Corte Noturna equilibrando a temida reputação de senhor cruel da Corte dos Pesadelos com a devoção incansável para proteger Velaris, a cidade oculta dos sonhos.',
      'Filho de um Grão-Senhor Grã-Feérico e de uma mãe illyriana, cresceu carregando o preconceito de ser visto como um bastardo de sangue misto, precisando provar seu valor tanto nos campos de treino illyrianos quanto na política traiçoeira das cortes. Sua vida foi marcada por uma tragédia profunda quando seu antigo amigo, Tamlin, revelou a localização de sua mãe e de sua irmã mais nova ao pai dele — resultando no assassinato brutal das duas, uma perda que Rhysand vingou matando o Grão-Senhor da Corte Primaveril e assumindo seu próprio título logo em seguida.',
      'Apesar de ter se submetido a décadas de sacrifícios Sob a Montanha para proteger seu povo, Rhysand encontrou sua verdadeira luz e propósito ao lado de Feyre Archeron, sua parceira e Grã-Senhora. Movido por um amor devoto e incondicional, ele coloca a liberdade, as escolhas e a felicidade dela acima de tudo — inclusive de sua própria vida.',
    ],
    pontosfortes: [
      'Poder Bruto Incomparável: Como o Grão-Senhor mais forte da história de Prythian, possui uma reserva de magia quase ilimitada, capaz de desintegrar exércitos inteiros em névoa e escuridão com um único pensamento.',
      'Mestre da Mente (Daemati): É o Daemati mais poderoso do mundo, conseguindo invadir, ler, manipular, construir escudos impenetráveis ou estilhaçar mentes à distância sem deixar rastros.',
      'Guerreiro Illyriano Treinado: Além de sua magia de Grão-Senhor, possui séculos de treinamento brutal nos acampamentos illyrianos, sendo letal no combate corpo a corpo e com espadas.',
      'Manipulação da Escuridão: Conhecido como a Noite Encarnada, controla a escuridão como arma física e escudo, além de dominar o voo através de suas asas illyrianas invocáveis.',
    ],
    vulnerabilidades: [
      'Tendência ao autossacrifício extremo, traumas profundos de seus anos Sob a Montanha e o hábito de esconder verdades dolorosas para poupar quem ama. Apesar de seu poder quase ilimitado, sua magia pode se esgotar até a morte — e sua reputação de vilão dificulta a confiança das outras cortes.',
    ],
    atosmarcantes: [
      'A Faca Contra Amarantha: Mesmo fraco, ferido e com seus poderes restritos Sob a Montanha, Rhysand não hesitou em erguer uma adaga e avançar contra Amarantha no momento em que ela torturava Feyre, arriscando a própria vida para tentar matá-la.',
      'A Punição na Cidade Escavada: Diante de toda a Corte dos Pesadelos, quebrou sem piedade os ossos do braço de Keir após o lorde ousar insultar Feyre — deixando claro que ninguém toca ou desrespeita sua Grã-Senhora.',
      'A Noite Triunfante em Velaris: Durante o ataque surpresa de Hybern, surgiu nos céus de Velaris como a própria Morte Encarnada e a Noite Triunfante, dizimando os invasores do ar enquanto os soldados inimigos caíam sem vida ao redor de sua cidade.',
      'O Massacre na Guerra e a Piscadinha: No campo de batalha na guerra contra Hybenr, enevoou uma legião inteira do exército de Hybern em segundos — e, mesmo no auge da destruição, virou-se para dar uma piscadinha provocadora e confiante para Feyre.',
      'O Sacrifício pelo Caldeirão: No momento mais crítico da guerra, entregou até a última gota de sua magia e de sua vida para ajudar Feyre a refazer o Caldeirão, morrendo para salvar Prythian antes de ser trazido de volta pelos sete Grão-Senhores.',
    ],
    falas: [
      'Às estrelas que ouvem e aos sonhos que são atendidos.',
      'Aí está você. Estava à sua procura.',
      'Eu teria esperado quinhentos anos a mais por você. Mil anos. E se este for o único tempo que nos resta, então terá valido a pena.',
      'Feyre, Querida'
    ],
  },

  azriel: {
    historia: [
      'Mestre-espião da Corte Noturna e membro leal do Círculo Íntimo, Azriel é um guerreiro illyriano silencioso, letal e profundamente marcado pelo passado. Filho bastardo de um lorde illyriano com uma empregada, nasceu fora do casamento e cresceu rejeitado dentro da própria casa.',
      'Durante a infância, foi trancafiado em um porão escuro e sem janelas pelo pai cruel, recebendo apenas o mínimo para sobreviver e sendo proibido de ver a própria mãe. Foi naquela escuridão absoluta e solitária que o vento e as sombras passaram a sussurrar para ele — ensinando-o sua língua antiga e despertando o dom raríssimo de Encantador de Sombras, capaz de comandar as trevas para espionar, ouvir segredos a quilômetros e envolver inimigos.',
      'A crueldade de sua família atingiu o ápice quando seus dois meio-irmãos mais velhos queimaram suas mãos no fogo até deixá-las cobertas de cicatrizes permanentes. Resgatado desse inferno e acolhido pela mãe de Rhysand ao lado de Cassian, Azriel encontrou nos dois não apenas aliados, mas irmãos de alma — transformando sua dor silenciosa em uma lealdade inabalável por aqueles que ama e por Velaris.',
    ],
    pontosfortes: [
      'Encantador de Sombras (Shadowsinger): Possui um dom raríssimo e antigo que permite falar, ouvir e comandar as sombras — usando-as para se ocultar completamente, deslizar sem fazer som, sufocar inimigos ou captar segredos sussurrados a quilômetros de distância.',
      'Mestre em Armas e Furtividade: É mortal tanto em combates aéreos quanto no corpo a corpo, destacando-se pelo uso impecável de adagas e pela empunhadura da lendária Reveladora da Verdade (Truth-Teller), uma lâmina antiga que só responde a ele.',
      'Mestre-Espião Insuperável: Como chefe de inteligência de Rhysand, é o melhor rastreador e interrogador de Prythian, descobrindo planos inimigos e infiltrações antes mesmo que comecem.',
      'Guerreiro Illyriano de Elite: Ao lado de Cassian e Rhysand, está entre os três guerreiros illyrianos mais letais da história — tendo vencido o temido Rito de Sangue ao alcançar o topo de Ramiel.',
    ],
      vulnerabilidades: [
      ' Profundos traumas de infância, sentimento silencioso de indignidade e dificuldade em expressar suas próprias dores. Apesar de seu autocontrole frio, perde a razão quando aqueles que ama são ameaçados — além de carregar cicatrizes físicas e emocionais que o fazem acreditar não merecer felicidade.',
    ],
    atosmarcantes: [
      'A Conquista do Rito de Sangue: Ao lado de Cassian e Rhysand, sobreviveu ao brutal Rito de Sangue illyriano e tocou o monólito no topo de Ramiel — um feito raríssimo que provou sua força muito além do preconceito de sua origem.',
      'O Resgate Suicida no Acampamento de Hybern: Infiltrou-se no acampamento inimigo para resgatar Elain Archeron e Briar das mãos do Cauldron/Rei de Hybern, enfrentando criaturas letais mesmo com as asas gravemente feridas.',
      'A Proteção em Sangravah: Durante o ataque de Hybern ao templo de Sangravah, resgatou a sacerdotisa Gwyneth Berdara (Gwyn) dos soldados invasores, salvando sua vida no momento mais sombrio do massacre.',
    ],

    falas: [
      'Cuidado com como fala de minha Grã-Senhora.',
    ],
  },

  cassian: {
    historia: [
      'À frente dos exércitos da Corte Noturna como Comandante-Geral, Cassian une a força bruta de um guerreiro lendário a um coração leal e protetor. Sua história, porém, começou longe de qualquer glória: fruto de uma união fora do casamento entre uma lavadeira e um guerreiro sem nome, foi arrancado dos braços da mãe na primeira infância e abandonado à própria sorte nos acampamentos illyrianos, onde precisou lutar por cada pedaço de pão e abrigo contra o desprezo de seu próprio povo.',
      'O destino lhe deu uma segunda chance quando cruzou o caminho de Rhysand e da mãe dele, que o acolheram sem julgamentos. Junto de Rhysand e Azriel, Cassian construiu uma irmandade escolhida — um laço de alma que superou qualquer falta de parentesco. Ainda assim, o luto por sua mãe deixou uma ferida aberta; ao descobrir que ela havia sido explorada até a morte e descartada sem dignidade por aqueles que a maltrataram, sua fúria falou mais alto, levando-o a reduzir o acampamento natal a cinzas.',
      'Hoje, ele canaliza toda a sua intensidade para proteger Velaris e inspirar novos guerreiros — encontrando em Nestha Archeron não apenas sua parceira destinada, mas alguém à altura de sua tempestade.',
    ],
    pontosfortes: [
      'Vencedor do Rito de Sangue: Sobreviveu à brutal prova illyriana e tocou o monólito no topo de Ramiel ao lado de Rhysand e Azriel, um feito raríssimo que consagra sua elite entre os guerreiros.',
      'Mestre em Estratégia Militar: Como Comandante-Geral dos exércitos da Corte Noturna, lidera legiões inteiras com visão tática, coragem na linha de frente e comando absoluto nos céus e em terra.',
      'Empatia e Coração Aberto: Diferente da postura fria de muitos guerreiros, Cassian usa o humor, a leveza e o acolhimento para quebrar barreiras emocionais, sem jamais julgar as cicatrizes alheias.',
      'Lealdade Inabalável: Coloca o próprio corpo na linha de frente para proteger seu Círculo Íntimo e Velaris, enfrentando qualquer exército ou criatura sem recuar um passo.',
    ],
     vulnerabilidades: [
      'Temperamento impulsivo, pouca paciência para jogos políticos e uma insegurança silenciosa ligada à sua origem bastarda. Por não possuir magia elemental e lutar sempre na linha de frente, expõe o próprio corpo a riscos extremos para proteger aqueles que ama.',
    ],
    atosmarcantes: [
      'A Promessa às Rainhas Humanas e a Nestha: Durante a tensa reunião com as rainhas mortais em Corte de Névoa e Fúria, diante da indiferença delas ao destino da humanidade, Cassian fez um juramento solene a Nestha de que ele e a Corte Noturna lutariam para proteger os humanos e a família dela.',
      'O Rastejar Pelas Pedras em Hybern: Mesmo com as asas dilaceradas e gravemente ferido no chão de Hybern, arrastou-se na ponta dos dedos em uma agonia extrema apenas para tentar alcançar Nestha e impedir que ela fosse jogada no Caldeirão.',
      'A Dança da Morte: Nos campos de batalha contra o exercito de Hybern, protagonizou um massacre tão preciso, fluido e implacável contra as legiões inimigas que Feyre descreveu seus movimentos com a espada como uma verdadeira dança da morte.',
      'O Renascimento das Valquírias: Dedicou seus dias na Casa do Vento a treinar Nestha, Gwyn e Emerie, ajudando-as a superar seus traumas e a conquistar o temido Rito de Sangue como a nova geração de Valquírias.',
    ],

    falas: [
      'Vamos, Feyre. Não mordemos. A não ser que peça.',
      'Eu não tenho medo de você, Nestha. Nem do seu fogo, nem da sua língua afiada.',
      'Eu te amo. Desde o primeiro momento em que pus os olhos em você, Nestha.',
    ],
    
  },

  nualaecreweedin: {
    historia: [
      'Gêmeas meio-wraith que servem na Casa do Vento, Nuala e Cerridwen são as guardiãs silenciosas da Corte Noturna. Caminham sem ser notadas, escutam o que ninguém ouve e guardam segredos com lealdade absoluta.',
      'Por trás da discrição, há duas irmãs inseparáveis, sempre atentas às necessidades de quem protegem. O seu cuidado, embora discreto, é uma peça essencial do lar de Rhysand e Feyre.',
    ],
    pontosfortes: [
      'Servem na Casa do Vento e cuidam dos moradores com dedicação.',
      'Recolhem e guardam informações vitais, tornando-se os olhos e ouvidos discretos da corte.',
      'Mostram lealdade inabalável a Rhysand, Feyre e à Corte Noturna.',
      'Provam que o cuidado silencioso também sustenta uma corte inteira.',
    ],
    falas: [
      'Acreditam que quem sabe ouvir descobre mais do que quem sabe falar.',
      'Mostram que ser invisível aos outros não torna ninguém menos importante.',
    ],
     vulnerabilidades: [
      '',
    ],
  },

  stryga: {
    historia: [
      'Figura ancestral ligada ao sangue, à morte e ao destino, a Stryga é uma das criaturas mais antigas e temidas do mundo, cercada de lendas que poucos ousam repetir. A sua força é primordial e as suas magias vêm de uma época anterior às cortes.',
      'Conhecida como a Tecelã, associa-se aos fios que ligam vida e destino. Cruzar o seu caminho é aceitar que as regras comuns deixam de valer.',
    ],
    pontosfortes: [
      'Detém conhecimentos anteriores à história das cortes de Prythian.',
      'É lembrada como Tecelã, ligada aos fios de sangue, morte e destino.',
      'Habita lugares esquecidos, longe do alcance de reis e Grão-Senhores.',
      'Faz de cada encontro com ela um teste de coragem e respeito.',
    ],
    falas: [
      'Lembra que há poderes mais antigos do que qualquer trono.',
      'Dá a entender que o destino pode ser tecido, mas nunca sem custo.',
    ],
  },

  morringa: {
    historia: [
      'Prima de Rhysand e uma das guerreiras mais formidáveis de Prythian, Mor é conhecida como a Morrigan. Ela transforma a verdade em arma e a liberdade em bandeira, escondendo um poder devastador atrás de um sorriso cativante.',
      'Deixou para trás uma família que a queria submissa e encontrou, no coração de Velaris, uma família escolhida disposta a lutar por ela. Nunca deixou de ser uma voz firme pela liberdade.',
    ],
    pontosfortes: [
      'Rejeitou as amarras da sua família e construiu a sua própria vida na Corte Noturna.',
      'Integrou o Círculo Íntimo e protegeu Velaris ao lado de Rhysand.',
      'Lutou na guerra contra Hybern, usando o seu poder e a sua astúcia.',
      'Tornou-se símbolo de lealdade, alegria e resistência para quem a rodeia.',
    ],
    falas: [
      'Diz que a verdade é o escudo de quem não tem medo de ser quem é.',
      'Defende que liberdade vale mais do que qualquer título.',
    ],
     vulnerabilidades: [
      '',
    ],
  },

  feyre: {
    historia: [
      'De caçadora humana que alimentava a família à Grã-Senhora da Corte Noturna, Feyre venceu a maldição, os desafios sob a Montanha e a própria dor. Matou Amarantha e voltou transformada, com o poder de várias cortes nas veias.',
      'Alma de artista, transforma o que sente em cor, traço e coragem. Ao lado de Rhysand, lidera com empatia e uma determinação que nada abala, e mostra que a verdadeira força está em reconstruir-se depois de quase ter sido quebrada.',
    ],
    pontosfortes: [
      'Venceu os desafios de Amarantha e libertou Prythian da sua tirania.',
      'Foi restituída à vida pelos Grão-Senhores, tornando-se feérica com o poder de várias cortes.',
      'Tornou-se Grã-Senhora da Corte Noturna ao lado de Rhysand.',
      'Liderou a união das cortes contra o Rei de Hybern e ajudou a vencer a guerra.',
    ],
    falas: [
      'Acredita que arte e coragem são formas diferentes de sobreviver.',
      'Mostra que ninguém precisa abandonar quem foi para se tornar quem deve ser.',
    ],
     vulnerabilidades: [
      '',
    ],
  },

  ianthe: {
    historia: [
      'Alta Sacerdotisa da Corte Primaveril, Ianthe sabe que fé e política podem ser a mesma moeda. Entre templos e rituais, tece alianças, guarda segredos e persegue influência com uma ambição que poucos percebem a tempo.',
      'Sob o véu da devoção, esconde uma mente afiada e perigosa. A sua presença na corte de Tamlin mostrou como a manipulação pode ser sutil e devastadora.',
    ],
    pontosfortes: [
      'Ocupou o posto de Alta Sacerdotisa da Corte Primaveril.',
      'Usou a religião como instrumento de poder e influência.',
      'Manipulou Tamlin e os eventos da corte em benefício dos seus próprios planos.',
      'Aproximou-se de forças perigosas na busca por poder.',
    ],
    falas: [
      'Mostrava devoção ao público enquanto guardava ambição em segredo.',
      'Fez da fé um disfarce para a sua sede de poder.',
    ],
  },

  amren: {
    historia: [
      'Criatura de poder primordial presa em um corpo feérico, Amren é a vice-comandante da Corte Noturna. Tem fome de joias e de sangue, uma língua afiada e uma lealdade que nunca falha com Rhysand e Velaris.',
      'Por trás da aparência frágil existe uma entidade tão antiga quanto as lendas sussurradas sobre o fim do mundo. Mestra de línguas e enigmas esquecidos, é a mente estratégica mais afiada da corte.',
    ],
    pontosfortes: [
      'Serve como vice-comandante da Corte Noturna.',
      'Decifrou o Livro dos Suspiros, peça crucial na guerra contra Hybern.',
      'Domina línguas e saberes que ninguém mais conhece.',
      'Protege Velaris com um poder que quase ninguém viu em sua forma plena.',
    ],
    falas: [
      'Deixa claro que o que parece frágil pode ser o mais antigo e o mais feroz.',
      'Defende os seus com uma lealdade tão afiada quanto a sua língua.',
    ],
  },

  dagdanebraghannag: {
    historia: [
      'Irmãos gêmeos a serviço do Rei de Hybern, Dagdan e Braghannag são guerreiros de força brutal e lealdade cega. Combatentes implacáveis e portadores de magias escuras, representam uma das ameaças mais temidas nas guerras de Prythian.',
      'Lideravam tropas com crueldade e precisão tática, e a sua sinergia em combate era uma das armas mais letais do exército de Hybern.',
    ],
    pontosfortes: [
      'Serviram o Rei de Hybern como comandantes e guerreiros.',
      'Lutaram em dupla, combinando força e táticas coordenadas.',
      'Usaram magias escuras para subjugar e intimidar os inimigos.',
      'Representaram a face mais brutal do exército de Hybern.',
    ],
    falas: [
      'Agiam como se fossem uma só vontade, sempre fiéis à ordem do rei.',
      'Onde marchavam, a esperança precisava se esconder.',
    ],
  },

  entalhador: {
    historia: [
      'Entidade milenar aprisionada nas profundezas da Prisão, o Entalhador assume a aparência enganosa de um garoto de olhos violeta hipnotizantes. Guardião de segredos esquecidos, conhece histórias que o tempo apagou.',
      'A sua calma é tão antiga quanto o seu poder, e igualmente perigosa. Quem o encontra aprende que a inocência pode ser apenas uma máscara.',
    ],
    pontosfortes: [
      'Permaneceu aprisionado por eras nas profundezas da Prisão.',
      'Escondeu o seu poder sob a aparência de um garoto de olhos violeta.',
      'Guardou segredos que antecedem a própria história das cortes.',
      'Provou que as maiores ameaças nem sempre têm aparência ameaçadora.',
    ],
    falas: [
      'Dá a entender que nada é tão inocente quanto parece.',
      'Mostra que o tempo faz de certos segredos a sua maior arma.',
    ],
  },

  emerie: {
    historia: [
      'Illyriana de espírito inquebrável, Emerie superou o confinamento e as limitações impostas às fêmeas do seu povo. Ao lado de Nestha e Gwyn, forjou-se como Valquíria e descobriu, na irmandade, a força para erguer as próprias asas.',
      'A sua coragem é de aço, mas o que a sustenta são as amigas que escolheu. Mostra que a verdadeira liberdade também se conquista em conjunto.',
    ],
    pontosfortes: [
      'Superou as restrições impostas às fêmeas illyrianas.',
      'Treinou como Valquíria ao lado de Nestha e Gwyn.',
      'Ergueu as próprias asas com orgulho e liberdade.',
      'Tornou-se exemplo de resiliência para quem ainda acredita que não pode mudar o seu destino.',
    ],
    falas: [
      'Acredita que irmandade é a melhor forma de coragem.',
      'Mostra que asas se abrem quando alguém acredita nelas.',
    ],
  },

  gwyn: {
    historia: [
      'Sacerdotisa da Biblioteca da Casa do Vento, Gwyn encontrou em Nestha e Emerie o apoio para curar as próprias feridas. Doce, resiliente e ágil, descobriu que bondade e força podem caminhar juntas.',
      'Como Valquíria, mostra que a luz também sabe lutar. Entre pergaminhos e treinos, construiu uma nova versão de si mesma, mais confiante e livre.',
    ],
    pontosfortes: [
      'Serviu como sacerdotisa na Biblioteca da Casa do Vento.',
      'Aliou-se a Nestha e Emerie, formando uma irmandade de apoio mútuo.',
      'Tornou-se Valquíria, aprendendo a lutar com agilidade e determinação.',
      'Curou-se das próprias feridas encontrando força na amizade.',
    ],
    falas: [
      'Mostra que mesmo a menor luz atravessa a escuridão.',
      'Defende que gentileza e coragem não se excluem.',
    ],
  },

  lucien: {
    historia: [
      'Embaixador de olhar inconfundível, com um olho de metal encantado, Lucien carrega o fogo e as folhas da Corte Outonal, mas também um passado complicado com a própria família. Astuto, elegante e de humor afiado, vive entre lealdades antigas e novos caminhos.',
      'Foi amigo e aliado de Feyre na Corte Primaveril e, mais tarde, descobriu segredos sobre as suas origens que mudaram a forma como se vê. Segue em busca do seu lugar.',
    ],
    pontosfortes: [
      'Serviu como emissário da Corte Primaveril e acompanhou Tamlin e Feyre.',
      'Distanciou-se da família na Corte Outonal para seguir o seu próprio caminho.',
      'Foi aliado fiel de Feyre quando ela mais precisou.',
      'Descobriu verdades sobre as suas origens que o levaram a repensar o próprio destino.',
    ],
    falas: [
      'Acredita que pertencer é uma escolha, não uma herança.',
      'Usa o humor para esconder feridas que raramente mostra.',
    ],
  },

  helion: {
    historia: [
      'Grão-Senhor da Corte Diurna, Helion é carismático, brilhante e guardião de conhecimentos ancestrais que o resto do mundo esqueceu. Mestre da luz e do voo, esconde atrás do sorriso encantador uma força capaz de iluminar todo o continente.',
      'Possui uma vasta biblioteca de feitiços antigos e alia sabedoria a um humor leve. É um dos Grão-Senhores que se uniram contra Hybern.',
    ],
    pontosfortes: [
      'Governa a Corte Diurna com carisma e inteligência.',
      'Guarda bibliotecas e pergaminhos repletos de feitiços esquecidos.',
      'Aliou-se aos outros Grão-Senhores contra Hybern.',
      'Mostrou que sabedoria e leveza podem andar juntas no poder.',
    ],
    falas: [
      'Diz, com bom humor, que a luz também guarda segredos.',
      'Acredita que conhecimento só tem valor quando é usado para proteger.',
    ],
  },

  eris: {
    historia: [
      'Herdeiro da Corte Outonal e filho mais velho de Beron, Eris domina a arte da intriga. Frio, calculista e letal com o fogo, move-se pelos salões do poder como quem joga xadrez.',
      'Quem o julga apenas pela fachada deixa de ver as peças que ele move em silêncio. Joga em vários tabuleiros, sempre com os seus próprios objetivos em mente.',
    ],
    pontosfortes: [
      'Preparou-se desde cedo para herdar a Corte Outonal.',
      'Fez da política e da intriga as suas armas favoritas.',
      'Manteve alianças ocultas para proteger os próprios planos.',
      'Mostrou domínio absoluto sobre o fogo e a estratégia.',
    ],
    falas: [
      'Dá a entender que cada sorriso seu é uma jogada.',
      'Acredita que poder bem usado vale mais do que força bruta.',
    ],
  },

  thesan: {
    historia: [
      'Grão-Senhor da Corte de Dawn, Thesan governa com bondade, sabedoria e uma luz que cura. O seu poder é o do amanhecer: acolhe, protege e inspira o povo com uma graça serena.',
      'Aliado das cortes que enfrentaram Hybern, é prova de que a compaixão também pode ser uma forma de liderança.',
    ],
    pontosfortes: [
      'Governa a Corte de Dawn com compaixão e justiça.',
      'Usa a luz do amanhecer para curar e restaurar.',
      'Aliou-se às outras cortes na luta contra Hybern.',
      'Inspira o seu povo com serenidade e esperança.',
    ],
    falas: [
      'Acredita que o amanhecer chega para todos, mesmo nas noites mais longas.',
      'Mostra que bondade também é uma forma de poder.',
    ],
  },

  tarquin: {
    historia: [
      'Grão-Senhor da Corte Veranesca, Tarquin domina as águas e as marés e tem um carisma que conquista até os mais desconfiados. Progressista e justo, valoriza a liberdade e a beleza vibrante do seu reino à beira-mar.',
      'O seu poder é calmo como a maré, mas profundo como o oceano. Governa a pensar no futuro do seu povo e na paz entre as cortes.',
    ],
    pontosfortes: [
      'Assumiu o governo da Corte Veranesca com visão progressista.',
      'Mostrou domínio sobre as águas e as marés em momentos decisivos.',
      'Aliou-se aos que combateram a ameaça de Hybern.',
      'Defendeu liberdade e justiça como pilares do seu reino.',
    ],
    falas: [
      'Diz que quem respeita o mar aprende a respeitar o próximo.',
      'Acredita que um bom governante é aquele que constrói pontes, não muros.',
    ],
  },

  suriel: {
    historia: [
      'Entidade ancestral envolta em mantos escuros, o Suriel conhece segredos de Prythian, passados e futuros. A sua aparência assusta, mas ele partilha verdades preciosas com quem o trata com respeito.',
      'Feyre o encontrou nas florestas, quando precisava de respostas, e dele recebeu pistas que se mostraram decisivas. É o guardião do que muitos preferem não saber.',
    ],
    pontosfortes: [
      'Guarda conhecimento sobre os segredos de Prythian.',
      'Foi capturado por Feyre e deu-lhe pistas essenciais sobre a maldição.',
      'Mostra que respeito é o preço justo pelas suas respostas.',
      'Aparece como guia estranho, mas valioso, para quem tem coragem de procurá-lo.',
    ],
    falas: [
      'Lembra que verdades custam respeito e, às vezes, um bom chá.',
      'Fala com a calma de quem já viu o fim de muitas histórias.',
    ],
  },

  kallias: {
    historia: [
      'Grão-Senhor da Corte Invernal, Kallias comanda o gelo, a neve e o frio cortante com honra e serenidade. Por trás da calma glacial há um líder leal ao seu povo e à sua família, que prefere proteger a aparecer.',
      'Aliado de Rhysand, enfrentou ao seu lado as ameaças contra Prythian. O seu palácio de cristal é belo, mas é o seu caráter que mais brilha.',
    ],
    pontosfortes: [
      'Governa a Corte Invernal com honra e firmeza.',
      'Domina o gelo e as nevascas como poucos.',
      'Aliou-se a Rhysand e outros Grão-Senhores contra Hybern.',
      'Protegeu a sua família e o seu povo com lealdade inabalável.',
    ],
    falas: [
      'Mostra que sob o gelo o coração pode ser firme e caloroso.',
      'Acredita que governar é, antes de tudo, proteger.',
    ],
  },

  beron: {
    historia: [
      'Grão-Senhor da Corte Outonal e pai de Eris, Lucien e dos demais herdeiros, Beron governa com punho de ferro e astúcia política. O seu poder está ligado às chamas e ao outono.',
      'A sua severidade moldou, para o bem ou para o mal, a vida dos filhos e o destino da sua corte. Para ele, o poder vem antes de qualquer afeto.',
    ],
    pontosfortes: [
      'Governa a Corte Outonal com autoridade absoluta.',
      'Usa o fogo e a política como instrumentos de poder.',
      'Moldou a vida dos filhos com disciplina rígida e pouco afeto.',
      'Colocou a sobrevivência da sua corte acima de tudo.',
    ],
    falas: [
      'Age como se a autoridade fosse mais importante que o afeto.',
      'Representa o poder que se mantém a qualquer custo.',
    ],
  },

  reidehybern: {
    historia: [
      'Governante cruel e manipulador, o Rei de Hybern planejou a guerra contra as Cortes de Prythian. Com o poder do Caldeirão ao seu alcance e exércitos imensos sob o seu comando, quis derrubar a Muralha e subjugar o continente.',
      'A sua ambição não conhecia limites, nem piedade. Foi derrotado por quem ele subestimou, e o seu fim marcou a queda de uma das maiores ameaças que Prythian já viu.',
    ],
    pontosfortes: [
      'Obteve o Caldeirão e usou o seu poder para os seus planos de dominação.',
      'Aliou-se a Amarantha e manipulou as forças contra as cortes.',
      'Derrubou a Muralha e lançou Prythian numa guerra de grande escala.',
      'Foi morto por Nestha, que cumpriu a sua promessa de vingança.',
    ],
    falas: [
      'Acreditava que o poder bastava para subjugar qualquer um.',
      'Provou que quem quer tudo costuma perder tudo.',
    ],
  },
};
