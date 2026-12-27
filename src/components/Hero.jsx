import { useRef } from 'react';
import { CV } from '../content';

const ECHOES = [5, 4, 3, 2, 1, 0];

export default function Hero() {
  const motion = useRef(null);

  // O rastro abre e fecha conforme o ponteiro cruza a tela.
  const stretch = (e) => {
    if (e.pointerType !== 'mouse') return;
    motion.current.style.setProperty('--gap', (0.3 + (e.clientX / window.innerWidth) * 1.5).toFixed(2));
  };

  return (
    <section className="hero" id="topo" onPointerMove={stretch}>
      <p className="motion" lang="en" ref={motion}>
        {ECHOES.map((i) => (
          <span key={i} style={{ '--i': i }} aria-hidden={i > 0 || undefined}>Life is<br />motion</span>
        ))}
      </p>
      <div className="container hero-text">
        <h1>Tiro produtos novos do papel na inovação da Movement.</h1>
        <p>
          Sou Luis Ciaramicoli, estagiário de inovação na Movement (Brudden). Participo do discovery,
          prototipo e desenvolvo soluções full-stack e mobile para saúde e fitness.
        </p>
        <div className="actions">
          <a href="#experiencia" className="btn btn-primary">Ver experiência</a>
          <a className="btn" {...CV}>Baixar currículo</a>
        </div>
      </div>
    </section>
  );
}
