import { useState } from 'react';
import { EMAIL, LINKS } from '../content';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contato" className="contact">
      <div className="container">
        <h2>Vamos conversar</h2>
        <p className="lead">
          Estou aberto a oportunidades em desenvolvimento e pesquisa. Moro em Tupã (SP) e trabalho
          de forma remota ou híbrida.
        </p>
        <a href={`mailto:${EMAIL}`} className="email">{EMAIL}</a>
        <button className="btn" onClick={copy} aria-live="polite">
          {copied ? 'E-mail copiado' : 'Copiar e-mail'}
        </button>
        <ul className="links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <strong>{l.label}</strong>
                <span>{l.value}</span>
              </a>
            </li>
          ))}
        </ul>
        <footer>
          <p>&copy; {new Date().getFullYear()} Luis Ciaramicoli</p>
          <a href="#topo">Voltar ao topo</a>
        </footer>
      </div>
    </section>
  );
}
