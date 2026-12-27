// Arquivos da pasta public, com o caminho certo em qualquer hospedagem.
export const file = (name) => import.meta.env.BASE_URL + name;

export const EMAIL = 'luisgustavobonfim996@gmail.com';

export const CV = { href: file('curriculo.pdf'), download: 'Curriculo_Luis_Ciaramicoli.pdf' };

export const NAV = [
  { label: 'Experiência', id: 'experiencia' },
  { label: 'Projetos', id: 'projetos' },
  { label: 'Reconhecimento', id: 'reconhecimento' },
  { label: 'Contato', id: 'contato' },
];

export const LINKS = [
  { label: 'LinkedIn', value: 'luis-ciaramicoli', href: 'https://www.linkedin.com/in/luis-ciaramicoli/' },
  { label: 'GitHub', value: 'luisciaramicoli', href: 'https://github.com/luisciaramicoli' },
  { label: 'WhatsApp', value: '(14) 99754-7353', href: 'https://wa.me/5514997547353' },
  { label: 'Lattes', value: 'Currículo acadêmico', href: 'https://lattes.cnpq.br/1341430292224425' },
];

export const WORK_PROJECT = {
  title: 'Movement Arch',
  kind: 'Trabalho na Movement',
  description: 'Participei do desenvolvimento de funcionalidades para o Movement Arch, em duas frentes: uma para quem dá aula e outra para quem treina.',
  parts: [
    {
      title: 'App de smartwatch para instrutores',
      desc: 'Programei o aplicativo que avisa, no relógio, qual aluno precisa de atenção, o motivo e em que aparelho ele está. Funciona em smartwatches Android, como o Galaxy Watch.',
      stack: 'Kotlin',
      image: file('arch-smartwatch.webp'), width: 338, height: 209,
      imageAlt: 'Instrutora com um tablet ao lado de um smartwatch, que mostra o aviso "Amplitude baixa", o nome da aluna e o aparelho que ela está usando.',
    },
    {
      title: 'Desafios entre alunos',
      desc: 'Desenvolvi os desafios da gamificação, em que os alunos disputam posições em um ranking por aparelho, com pódio e pontuação pela carga movimentada.',
      stack: 'React',
      image: file('arch-ranking.webp'), width: 384, height: 219,
      imageAlt: 'Tela do Desafio de Força no leg press, com os três melhores alunos em destaque e o ranking dos demais.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'canna',
    title: 'Bengala Canna',
    kind: 'Tecnologia assistiva, desde 2022',
    description:
      'Bengala que percebe obstáculos no chão e na altura da cabeça, avisa por vibração e permite que a família saiba onde o usuário está. Coordeno o projeto, desenvolvido com testes junto a pessoas com deficiência visual.',
    deliverables: [
      'Firmware em C++ para os sensores ultrassônicos',
      'Aplicativo próprio em Flutter, para o usuário e para os familiares',
      'Localização enviada à família pelo celular, conectado à bengala por Bluetooth',
      'Circuito otimizado para baixo consumo de energia',
      'Top 20 nacional no Samsung Solve for Tomorrow',
    ],
    image: file('bengala.webp'),
    width: 923,
    height: 597,
    imageAlt: 'Três integrantes da equipe segurando o protótipo da bengala Canna.',
    stack: 'ESP32, Arduino, C++, Flutter',
  },
  {
    id: 'curadoria',
    title: 'Curadoria científica com LLMs',
    kind: 'Iniciação científica com bolsa FAPESP, 2025 a 2026',
    description:
      'Plataforma que tria artigos, extrai metadados e analisa citações, para que pesquisadores montem revisões sistemáticas sem ler tudo à mão.',
    deliverables: [
      'Busca semântica (RAG) com Gemini API e Qdrant',
      'Filtragem automática de artigos fora do escopo',
      'Interface para visualizar tendências de pesquisa',
    ],
    image: file('curadoria.webp'),
    width: 1312,
    height: 738,
    imageAlt: 'Página inicial da plataforma de curadoria científica.',
    stack: 'Python, Gemini API, Qdrant, RAG',
  },
  {
    id: 'centralagro',
    title: 'CentralAgro',
    kind: 'Plataforma agrícola, em desenvolvimento',
    description:
      'O produtor desenha o talhão no mapa e acompanha vigor da lavoura, umidade do solo e temperatura a cada nova imagem do Sentinel-2. Um assistente de IA responde dúvidas a partir de manuais técnicos e do histórico da área.',
    deliverables: [
      'Índices calculados no Google Earth Engine e explicados em linguagem de campo',
      'Assistente agronômico com contexto de cada área',
      'Marketplace de insumos',
    ],
    image: file('centralagro-painel.webp'),
    width: 1816,
    height: 1138,
    note: 'A imagem mostra dados ilustrativos.',
    imageAlt: 'Painel de safra do CentralAgro com NDVI médio, umidade do solo, alertas, gráfico da evolução do NDVI e mapa de vigor dos talhões.',
    stack: 'React, Python, Google Earth Engine, LLMs',
  },
  {
    id: 'centralagro-mobile',
    title: 'CentralAgro Mobile',
    kind: 'Aplicativo da plataforma, em desenvolvimento',
    description:
      'O CentralAgro no celular do produtor: mostra o vigor da lavoura, a chuva e a umidade do solo de cada talhão, com as análises a um toque.',
    deliverables: [
      'Previsão do tempo, risco de pragas, incêndios e estimativa de safra',
      'Mapa por satélite com os talhões salvos',
      'Assistente de IA e loja de insumos no mesmo aplicativo',
    ],
    image: file('centralagro-mobile.webp'),
    width: 1400,
    height: 788,
    note: 'As telas mostram dados ilustrativos.',
    imageAlt: 'Telas do aplicativo CentralAgro no celular.',
    stack: 'Flutter, Dart',
  },
  {
    id: 'sat',
    title: 'SAT',
    kind: 'TCC do curso técnico, 2024',
    description:
      'Sistema Administrativo Tecnológico, criado em equipe para pequenas e médias empresas administrarem o negócio em um só lugar.',
    deliverables: [
      'Gestão de clientes, funcionários e fornecedores',
      'Controle de estoque e vendas, com gráficos no painel',
      'Relatórios de vendas e emissão de holerites',
      'Controle de acesso e backup dos dados',
    ],
    image: file('sat.webp'),
    width: 1365,
    height: 768,
    imageAlt: 'Painel do SAT com totais de clientes, produtos, vendas e funcionários e gráficos de vendas e estoque.',
  },
];

export const PERSONAL_PROJECTS = [
  {
    title: 'Segunda Tela',
    desc: 'Transforma um tablet Android em monitor extra do computador com Linux, por cabo USB ou Wi-Fi, com toque e som.',
    stack: 'Python, Kotlin, GStreamer, H.264',
    url: 'https://github.com/luisciaramicoli/segunda-tela',
  },
  {
    title: 'M86 RGB',
    desc: 'Controla no Linux as luzes de um teclado que só tinha programa para Windows. Capturei a comunicação USB e reproduzi o protocolo por engenharia reversa.',
    stack: 'Python, USB',
    url: 'https://github.com/luisciaramicoli/m86rgb',
  },
  {
    title: 'Extensões para GNOME',
    desc: 'Personalizam o meu Linux com visual inspirado no macOS. São 11 extensões, entre elas dock com zoom, busca flutuante, central de controle e tela de bloqueio.',
    stack: 'JavaScript, CSS, GNOME Shell',
    url: 'https://github.com/luisciaramicoli/gnome-macos-extensions',
  },
];

export const CURRENT_JOB = {
  period: 'Trabalho atual, desde maio de 2026',
  title: 'Estagiário de inovação na Movement',
  desc: 'Na Movement, marca de equipamentos fitness da Brudden, ajudo a transformar ideias em produtos digitais de saúde e fitness.',
  steps: [
    { title: 'Discovery', desc: 'Entendo o problema e para quem ele importa antes de escrever código.' },
    { title: 'Prototipação', desc: 'Levo a ideia para a tela cedo, para testar e corrigir o rumo.' },
    { title: 'Desenvolvimento', desc: 'Construo a solução, com aplicativos em Kotlin e Flutter e interfaces em React.' },
  ],
};

export const EXPERIENCE = [
  {
    period: '2022 até hoje',
    title: 'Coordenador e desenvolvedor',
    org: 'Projeto Canna, iniciado na ETEC Massuyuki Kawano',
    desc: 'Conduzo pesquisa, prototipagem e testes com usuários, além do hardware e do firmware da bengala.',
  },
  {
    period: 'Out 2025 a mai 2026',
    title: 'Bolsista de iniciação científica',
    org: 'FAPESP, na FATEC Shunji Nishimura',
    desc: 'Pesquisei cientometria e curadoria de artigos com modelos de linguagem. Respondi pelo desenvolvimento da plataforma, pelas metas e pelos relatórios técnicos.',
  },
];

export const EDUCATION = [
  {
    period: 'Cursando, até 2027',
    title: 'Tecnólogo em Sistemas Inteligentes',
    org: 'FATEC Shunji Nishimura, em Pompeia',
    desc: 'Graduação iniciada em 2025. Foi nela que desenvolvi a pesquisa de curadoria científica com LLMs.',
  },
  {
    period: '2023 a 2024',
    title: 'Técnico em Desenvolvimento de Sistemas',
    org: 'ETEC Massuyuki Kawano, em Tupã',
    desc: 'Concluído com o TCC SAT, um sistema de gestão para pequenas e médias empresas.',
  },
  {
    period: '2022 a 2024',
    title: 'Ensino médio com ênfase em Ciências Exatas e Engenharias',
    org: 'ETEC Massuyuki Kawano, em Tupã',
    desc: 'Foi onde nasceu a Bengala Canna, criada como atividade de sala de aula.',
  },
];

export const TOOLS = [
  { group: 'IA e dados', items: 'Python, LLMs, Gemini API, RAG, Google Earth Engine' },
  { group: 'Web e APIs', items: 'React, JavaScript, Node.js, FastAPI' },
  { group: 'Mobile', items: 'Flutter, Kotlin' },
  { group: 'Hardware', items: 'ESP32, Arduino, C++' },
  { group: 'Base', items: 'Linux, bancos SQL e NoSQL' },
];

export const PHOTOS = [
  {
    src: file('canna-tv.webp'), width: 1052, height: 592,
    alt: 'Repórter de TV ao vivo em uma feira de tecnologia, com a equipe da Canna ao fundo.',
    title: 'Na TV, ao vivo da feira',
    desc: 'A Canna também foi notícia no G1 e na TV TEM.',
  },
  {
    src: file('campus-party-16.webp'), width: 1080, height: 612,
    alt: 'Equipe em frente ao letreiro gigante da Campus Party Brasil 16.',
    title: 'Campus Party Brasil 16',
    desc: 'Segunda participação, em 2024. A primeira foi na edição 15, em 2023.',
  },
  {
    src: file('feteps.webp'), width: 1200, height: 554,
    alt: 'Equipe da Canna com a camiseta da 15ª FETEPS.',
    title: 'FETEPS 2024',
    desc: 'Feira tecnológica do Centro Paula Souza.',
  },
];

export const PRESS = [
  {
    group: 'Na imprensa',
    links: [
      {
        title: 'Estudantes criam bengala multissensorial para pessoas com deficiência visual',
        where: 'g1 Bauru e Marília, 2023',
        url: 'https://g1.globo.com/sp/bauru-marilia/noticia/2023/09/17/estudantes-criam-bengala-multissensorial-para-pessoas-com-deficiencia-visual.ghtml',
      },
      {
        title: 'Vídeo: estudantes de Tupã desenvolvem bengala inteligente',
        where: 'TEM Notícias, TV TEM',
        url: 'https://g1.globo.com/sp/bauru-marilia/videos-tem-noticias-1-edicao/video/estudantes-de-tupa-desenvolvem-bengala-inteligente-para-pessoas-com-deficiencia-visual-11943656.ghtml',
      },
    ],
  },
  {
    group: 'Na FETEPS',
    links: [
      {
        title: 'Descrição do projeto Canna',
        where: 'FETEPS Virtual',
        url: 'https://feteps.cps.sp.gov.br/projetos/bengala-multissensorial-canna/',
      },
      {
        title: 'Projetos direcionados à redução das desigualdades',
        where: 'Centro Paula Souza, 2024',
        url: 'https://www.cps.sp.gov.br/feteps-conheca-projetos-direcionados-a-reducao-das-desigualdades/',
      },
      {
        title: 'Como a FETEPS forma líderes: a história da equipe da Canna',
        where: 'Site da FETEPS',
        url: 'https://feteps.cps.sp.gov.br/educacao-e-protagonismo-como-a-feteps-forma-lideres-para-um-novo-mundo/',
      },
    ],
  },
  {
    group: 'Campus Party e Samsung',
    links: [
      {
        title: 'Etecs e Fatecs apresentam 20 trabalhos na Campus Party 2024',
        where: 'Centro Paula Souza, 2024',
        url: 'https://www.cps.sp.gov.br/etecs-e-fatecs-apresentam-20-trabalhos-na-campus-party-2024/',
      },
      {
        title: 'Os 20 semifinalistas do Solve for Tomorrow',
        where: 'Samsung Newsroom, 2024',
        url: 'https://news.samsung.com/br/solve-for-tomorrow-brasil-anuncia-os-semifinalistas-da-11a-edicao',
      },
    ],
  },
];

// Trabalhos nos anais do congresso. O de 2022 fica sem link: a página traz endereço residencial.
export const CICFAI = [
  {
    title: 'Bengala multissensorial',
    where: '16º CICFAI Jr, UNIFAI, 2023',
    url: 'https://portal.fai.com.br/cic/cic2023/docs/anais/anais2023/cic_jr.pdf#page=209',
  },
  {
    title: 'Bengala multissensorial para deficientes visuais: projeto Canna',
    where: '15º CICFAI Jr, UNIFAI, 2022',
  },
];

export const PUBLICATIONS = [
  {
    title: 'Multissensorial walk: Canna project',
    where: 'Journal of Engineering Research, 2023',
    url: 'https://atenaeditora.com.br/catalogo/artigo-revista/bengala-multissensorial-para-deficientes-visuais-projeto-canna',
  },
  {
    title: 'Demandas para a educação brasileira no século XXI',
    where: 'Livro, Atena Editora, 2023',
    url: 'https://atenaeditora.com.br/catalogo/ebook/demandas-para-a-educacao-brasileira-no-seculo-xxi-desafios-emergentes',
  },
];
