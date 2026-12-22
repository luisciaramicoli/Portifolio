const TIMELINE = [
  { year: '2026', title: 'Estágio de inovação na Movement (Brudden)', desc: 'Discovery, prototipação e desenvolvimento full-stack de novos produtos.' },
  { year: '2026', title: 'CentralAgro', desc: 'Evolução do climAgro em uma plataforma de monitoramento por satélite com IA agronômica.' },
  { year: '2025', title: 'Bolsa FAPESP e graduação em Sistemas Inteligentes', desc: 'Iniciação científica em cientometria com LLMs, na FATEC Shunji Nishimura.' },
  { year: '2024', title: 'Técnico em Desenvolvimento de Sistemas', desc: 'Curso concluído na ETEC Massuyuki Kawano.' },
  { year: '2024', title: 'Top 20 no Samsung Solve for Tomorrow', desc: 'Reconhecimento nacional para a bengala Canna, também apresentada na Campus Party 16.' },
  { year: '2022', title: 'Início da bengala Canna', desc: 'Primeiro projeto de tecnologia assistiva, que coordeno até hoje.' },
];

const TOOLS = [
  { group: 'IA e dados', items: 'Python, LLMs, Gemini API, RAG, Google Earth Engine' },
  { group: 'Web e APIs', items: 'React, JavaScript, Node.js, FastAPI' },
  { group: 'Mobile', items: 'Flutter, Kotlin' },
  { group: 'Bancos de dados', items: 'SQL, NoSQL' },
  { group: 'Hardware', items: 'Arduino, ESP8266, C++, Linux' },
];

export default function About() {
  return (
    <section id="trajetoria" className="section">
      <div className="container">
        <h2 className="h2">Trajetória</h2>
        <p className="lead-sm">
          Comecei no ensino técnico, construindo uma bengala para pessoas com deficiência visual.
          Desde então trabalho com sensores, dados e IA aplicados a problemas concretos.
        </p>

        <ol className="timeline">
          {TIMELINE.map((t) => (
            <li key={t.title}>
              <span className="muted">{t.year}</span>
              <div>
                <h3>{t.title}</h3>
                <p className="muted">{t.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="h3">Ferramentas</h3>
        <dl className="tools">
          {TOOLS.map((t) => (
            <div key={t.group}>
              <dt className="muted">{t.group}</dt>
              <dd>{t.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
