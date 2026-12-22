import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CV } from '../cv';

const NAV = [
  { label: 'Projetos', id: 'projetos' },
  { label: 'Trajetória', id: 'trajetoria' },
  { label: 'Contato', id: 'contato' },
];

const QUICK = [
  { label: 'E-mail', href: 'mailto:luisgustavobonfim996@gmail.com' },
  { label: 'WhatsApp', href: 'https://wa.me/5514997547353' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luis-ciaramicoli/' },
  { label: 'GitHub', href: 'https://github.com/luisciaramicoli' },
];

export default function Header({ scrollTo, lenis }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);
  const pending = useRef(null);
  const scrollRef = useRef(scrollTo);
  scrollRef.current = scrollTo;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Marca no menu a seção que está no meio da tela.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = null;
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      // No fim da página, o contato é a seção ativa mesmo que seja curta.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contato';
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Com o menu aberto: página parada, Esc fecha e o foco vai para o primeiro link.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    lenis?.stop();
    firstLinkRef.current?.focus();
    const toggle = toggleRef.current;
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
      lenis?.start();
      toggle?.focus({ preventScroll: true });
      // A rolagem só começa com o menu já fechado e a página liberada.
      if (pending.current) {
        const id = pending.current;
        pending.current = null;
        requestAnimationFrame(() => scrollRef.current(id));
      }
    };
  }, [open, lenis]);

  // Ao passar para tela larga, o menu de celular fecha sozinho.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    if (open) {
      pending.current = id;
      setOpen(false);
    } else {
      scrollTo(id);
    }
  };

  return (
    <>
      <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
        <nav className="nav-inner" aria-label="Principal">
          <a href="#topo" onClick={go('topo')} className="nav-brand">Luis Ciaramicoli</a>
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="nav-cv" {...CV}>Currículo</a>
          <button
            ref={toggleRef}
            className="nav-toggle"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <ul className="mobile-links">
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  className={active === n.id ? 'is-active' : ''}
                  aria-current={active === n.id ? 'true' : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-foot">
            <ul className="quick">
              {QUICK.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{label}</a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary" {...CV}>Baixar currículo</a>
          </div>
        </div>
      )}
    </>
  );
}
