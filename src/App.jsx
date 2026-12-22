import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lenis, setLenis] = useState(null);

  // Rolagem suave, desligada para quem prefere menos movimento.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const l = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let frame = requestAnimationFrame(function raf(t) {
      l.raf(t);
      frame = requestAnimationFrame(raf);
    });
    setLenis(l);
    return () => {
      cancelAnimationFrame(frame);
      l.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback((id) => {
    const el = id === 'topo' ? 0 : document.getElementById(id);
    if (el === null) return;
    if (lenis) lenis.scrollTo(el, { offset: id === 'topo' ? 0 : -64, force: true });
    else if (el === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    else el.scrollIntoView({ behavior: 'smooth' });
  }, [lenis]);

  return (
    <>
      <a href="#projetos" className="skip">Pular para o conteúdo</a>
      <Header scrollTo={scrollTo} lenis={lenis} />
      <main>
        <Hero scrollTo={scrollTo} />
        <Projects lenis={lenis} />
        <About />
        <Contact />
      </main>
      <Footer scrollTo={scrollTo} />
    </>
  );
}
