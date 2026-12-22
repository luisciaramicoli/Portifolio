import { useState } from 'react';

const EMAIL = 'luisgustavobonfim996@gmail.com';

const LINKS = [
  { label: 'LinkedIn', value: 'luis-ciaramicoli', href: 'https://www.linkedin.com/in/luis-ciaramicoli/' },
  { label: 'GitHub', value: 'luisciaramicoli', href: 'https://github.com/luisciaramicoli' },
  { label: 'WhatsApp', value: '+55 (14) 99754-7353', href: 'https://wa.me/5514997547353' },
  { label: 'Lattes', value: 'Currículo acadêmico', href: 'https://lattes.cnpq.br/1341430292224425' },
];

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
    <section id="contato" className="section">
      <div className="container">
        <h2 className="h2">Contato</h2>
        <p className="lead-sm">
          Estou aberto a oportunidades em desenvolvimento e pesquisa. Moro em Tupã (SP) e trabalho
          de forma remota ou híbrida.
        </p>

        <div className="email-row">
          <a href={`mailto:${EMAIL}`} className="email">{EMAIL}</a>
          <button className="text-link" onClick={copy} aria-live="polite">
            {copied ? 'E-mail copiado' : 'Copiar e-mail'}
          </button>
        </div>

        <ul className="rows">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <span>{l.label}</span>
                <span className="muted">{l.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
