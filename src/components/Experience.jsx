import { file, CURRENT_JOB, EDUCATION, EXPERIENCE, TOOLS } from '../content';

function Timeline({ items }) {
  return (
    <ol className="jobs">
      {items.map((e) => (
        <li key={e.title}>
          <p className="job-period">{e.period}</p>
          <div>
            <h4>{e.title}</h4>
            <p className="job-org">{e.org}</p>
          </div>
          <p>{e.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <section id="experiencia" className="section section-tint">
      <div className="container">
        <div className="intro">
          <img src={file('perfil.webp')} alt="Retrato de Luis Ciaramicoli" width="400" height="480" loading="lazy" />
          <div>
            <p className="current">{CURRENT_JOB.period}</p>
            <h2>{CURRENT_JOB.title}</h2>
            <p className="lead">{CURRENT_JOB.desc}</p>
          </div>
        </div>
        <ol className="steps">
          {CURRENT_JOB.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>

        <h3 className="also">Outras experiências</h3>

        <Timeline items={EXPERIENCE} />

        <h3 className="also">Formação</h3>
        <Timeline items={EDUCATION} />

        <h3 className="also">Ferramentas</h3>
        <dl className="tools">
          {TOOLS.map((t) => (
            <div key={t.group}><dt>{t.group}</dt><dd>{t.items}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
