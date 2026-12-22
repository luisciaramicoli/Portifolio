import { CV } from '../cv';

export default function Hero({ scrollTo }) {
  return (
    <section className="hero" id="topo">
      <div className="container">
        <div className="hero-id">
          <img src="/perfil.jpg" alt="" width="600" height="800" className="avatar" fetchpriority="high" />
          <div>
            <p className="hero-name">Luis Ciaramicoli</p>
            <p className="muted">Sistemas Inteligentes, FATEC</p>
          </div>
        </div>

        <h1 className="h1">Construo sistemas com IA, IoT e dados de satélite.</h1>
        <p className="lead">
          Estudo Sistemas Inteligentes na FATEC e faço estágio de inovação na Movement (Brudden),
          onde trabalho com prototipação e desenvolvimento full-stack de novos produtos.
        </p>

        <div className="actions">
          <a href="#projetos" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('projetos'); }}>
            Ver projetos
          </a>
          <a className="btn" {...CV}>Baixar currículo</a>
        </div>
      </div>
    </section>
  );
}
