import { useState } from 'react';
import { PERSONAL_PROJECTS, PROJECTS, WORK_PROJECT } from '../content';

// No celular a lista de entregas abre no botão; no desktop ela fica sempre visível (index.css).
function Project({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`project ${open ? 'is-open' : ''}`}>
      <img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} loading="lazy" />
      <div className="project-text">
        <h3>{p.title}</h3>
        <p className="muted">{p.kind}</p>
        <p className="project-desc">{p.description}</p>
        <button className="more" aria-expanded={open} aria-controls={`detalhes-${p.id}`} aria-label={`${open ? 'Ocultar' : 'Ver'} detalhes de ${p.title}`} onClick={() => setOpen((o) => !o)}>
          {open ? 'Ocultar detalhes' : 'Ver detalhes'}
        </button>
        <ul id={`detalhes-${p.id}`}>
          {p.deliverables.map((d) => <li key={d}>{d}</li>)}
        </ul>
        {p.stack && <p className="muted">{p.stack}</p>}
        {p.note && <p className="muted">{p.note}</p>}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <h2>Projetos</h2>
        <article className="work">
          <div>
            <h3>{WORK_PROJECT.title}</h3>
            <p className="work-kind">{WORK_PROJECT.kind}</p>
          </div>
          <p className="work-desc">{WORK_PROJECT.description}</p>
          <ul>
            {WORK_PROJECT.parts.map((p) => (
              <li key={p.title}>
                <div className="work-shot">
                  <img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} loading="lazy" />
                </div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <p className="work-stack">{p.stack}</p>
              </li>
            ))}
          </ul>
        </article>

        <div className="projects">
          {PROJECTS.map((p) => <Project key={p.id} p={p} />)}
          <div className="personal">
            <h3>Projetos pessoais</h3>
            {PERSONAL_PROJECTS.map((p) => (
              <article key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <p className="muted">{p.stack}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver código de ${p.title} no GitHub`}>Ver código no GitHub</a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
