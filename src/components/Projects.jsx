import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const GITHUB = 'https://github.com/luisciaramicoli';

const PROJECTS = [
  {
    id: 'centralagro',
    title: 'CentralAgro',
    kind: 'Projeto atual',
    description:
      'Monitoramento de lavouras por satélite, assistente de IA agronômica e marketplace de insumos em uma só plataforma. Começou como climAgro, uma IA de análise meteorológica para a região de Tupã.',
    longDescription:
      'O produtor desenha o talhão no mapa e passa a acompanhar NDVI, umidade do solo e temperatura de superfície a cada nova imagem do Sentinel-2. Os índices são calculados no Google Earth Engine e apresentados em linguagem de campo. O assistente de IA responde dúvidas considerando manuais técnicos e o histórico da área, e o marketplace conecta a decisão à compra.',
    deliverables: [
      'Desenho de talhões no mapa com cálculo de área e perímetro.',
      'Índices NDVI, umidade e temperatura a partir de imagens Sentinel-2.',
      'Assistente de IA agronômica com contexto do histórico da área.',
      'Marketplace de insumos e app mobile em Flutter.',
    ],
    image: '/centralagro-painel.webp',
    width: 1816,
    height: 1138,
    note: 'Painel de safra com dados ilustrativos.',
    imageAlt: 'Painel de safra do CentralAgro com NDVI médio, umidade do solo, alertas, gráfico da evolução do NDVI e mapa de vigor dos talhões.',
    stack: ['React', 'Flutter', 'Python', 'Google Earth Engine', 'LLMs'],
  },
  {
    id: 'fapesp',
    title: 'Curadoria científica com LLMs',
    kind: 'Iniciação científica, FAPESP',
    description: 'Pipeline que usa modelos de linguagem para triar artigos, extrair metadados e organizar revisões sistemáticas.',
    longDescription:
      'Projeto de iniciação científica com bolsa FAPESP na FATEC Shunji Nishimura. O pipeline usa LLMs para extrair metadados, analisar citações e organizar uma base vetorial (RAG) que ajuda pesquisadores a encontrar o que importa em grandes volumes de artigos.',
    deliverables: [
      'Arquitetura RAG com Gemini API e Pinecone.',
      'Filtragem automática de artigos fora do escopo.',
      'Interface para visualizar tendências de pesquisa.',
    ],
    image: '/curadoria.png',
    width: 1919,
    height: 993,
    imageAlt: 'Página inicial da plataforma de curadoria científica.',
    stack: ['Python', 'LLMs', 'Gemini API', 'RAG'],
  },
  {
    id: 'canna',
    title: 'Bengala multissensorial Canna',
    kind: 'IoT e acessibilidade',
    description: 'Bengala com sensores ultrassônicos que avisa por vibração sobre obstáculos no chão e na altura da cabeça. Top 20 nacional no Samsung Solve for Tomorrow.',
    longDescription:
      'Projeto que coordeno desde 2022, desenvolvido com testes junto a pessoas com deficiência visual. A bengala usa Arduino e ESP8266 para detectar obstáculos aéreos e terrestres e devolve o aviso em vibração. Ficou entre os 20 finalistas nacionais do Samsung Solve for Tomorrow e foi apresentada na Campus Party 16.',
    deliverables: [
      'Circuito otimizado para baixo consumo de energia.',
      'Firmware em C++ para leitura dos sensores ultrassônicos.',
      'Top 20 nacional no Samsung Solve for Tomorrow.',
    ],
    image: '/bengala.jpeg',
    width: 923,
    height: 597,
    imagePosition: '50% 60%',
    imageAlt: 'Equipe do projeto segurando o protótipo da bengala multissensorial Canna.',
    stack: ['Arduino', 'ESP8266', 'C++'],
  },
];

const PUBLICATIONS = [
  {
    title: 'Multissensorial walk: Canna project',
    where: 'Journal of Engineering Research, 2023',
    url: 'https://atenaeditora.com.br/catalogo/artigo-revista/bengala-multissensorial-para-deficientes-visuais-projeto-canna',
  },
  {
    title: 'Demandas para a educação brasileira no século XXI',
    where: 'Atena Editora, 2023',
    url: 'https://atenaeditora.com.br/catalogo/ebook/demandas-para-a-educacao-brasileira-no-seculo-xxi-desafios-emergentes',
  },
];

function ProjectDialog({ project, onClose, lenis }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!project && d.open) {
      d.close();
    }
  }, [project, lenis]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={() => { lenis?.start(); onClose(); }}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {project && (
        <div className="dialog-body">
          <div className="dialog-top">
            <div>
              <h3 id="dialog-title">{project.title}</h3>
              <p className="muted">{project.kind}</p>
            </div>
            <button className="icon-btn" onClick={() => ref.current.close()} aria-label="Fechar">
              <X size={20} />
            </button>
          </div>
          <p>{project.longDescription}</p>
          <h4>O que foi entregue</h4>
          <ul className="list">
            {project.deliverables.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="muted">{project.stack.join(', ')}</p>
          <a className="text-link" href={GITHUB} target="_blank" rel="noopener noreferrer">Abrir meu GitHub</a>
        </div>
      )}
    </dialog>
  );
}

export default function Projects({ lenis }) {
  const [open, setOpen] = useState(null);

  return (
    <section id="projetos" className="section">
      <div className="container">
        <h2 className="h2">Projetos</h2>

        <div className="projects">
          {PROJECTS.map((p) => (
            <article key={p.id} className="project">
              <figure>
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                />
                {p.note && <figcaption>{p.note}</figcaption>}
              </figure>
              <div className="project-head">
                <h3>{p.title}</h3>
                <p className="muted">{p.kind}</p>
              </div>
              <p>{p.description}</p>
              <p className="muted small">{p.stack.join(', ')}</p>
              <button className="text-link" onClick={() => setOpen(p)}>Ver detalhes</button>
            </article>
          ))}
        </div>

        <h3 className="h3">Publicações</h3>
        <ul className="rows">
          {PUBLICATIONS.map((p) => (
            <li key={p.title}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                <span>{p.title}</span>
                <span className="muted">{p.where}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} lenis={lenis} />
    </section>
  );
}
