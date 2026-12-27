import { CICFAI, PHOTOS, PRESS, PUBLICATIONS } from '../content';

function LinkList({ items, className = '' }) {
  return (
    <ul className={`link-list ${className}`}>
      {items.map((l) => (
        <li key={l.title}>
          {l.url ? <a href={l.url} target="_blank" rel="noopener noreferrer">{l.title}</a> : <strong>{l.title}</strong>}
          <span className="muted">{l.where}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Recognition() {
  return (
    <section id="reconhecimento" className="section section-tint">
      <div className="container">
        <h2>Reconhecimento</h2>
        <p className="lead">
          A Canna ficou no Top 20 nacional do Samsung Solve for Tomorrow e levou a equipe a feiras,
          congressos e à televisão.
        </p>
        <div className="photos">
          {PHOTOS.map((p) => (
            <figure key={p.src}>
              <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" />
              <figcaption><strong>{p.title}</strong>{p.desc}</figcaption>
            </figure>
          ))}
        </div>

        <div className="press">
          {PRESS.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <LinkList items={g.links} />
            </div>
          ))}
        </div>

        <h3 className="pubs-title">Apresentações no CICFAI Jr</h3>
        <p className="muted">Congresso de iniciação científica do Centro Universitário de Adamantina.</p>
        <LinkList items={CICFAI} className="pubs" />

        <h3 className="pubs-title">Publicações</h3>
        <LinkList items={PUBLICATIONS} className="pubs" />
      </div>
    </section>
  );
}
