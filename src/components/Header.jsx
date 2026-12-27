import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CV, NAV } from '../content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const toggleRef = useRef(null);

  // Marca no menu a seção que cruza o meio da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    ['topo', ...NAV.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <nav className="container nav-inner" aria-label="Principal">
        <a href="#topo" className="nav-brand" onClick={() => setOpen(false)}>Luis Ciaramicoli</a>
        <button
          ref={toggleRef}
          className="nav-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <ul id="menu" className={`nav-links ${open ? 'is-open' : ''}`}>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
          <li><a {...CV} onClick={() => setOpen(false)}>Currículo</a></li>
        </ul>
      </nav>
    </header>
  );
}
