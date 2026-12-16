import { useEffect, useState } from 'react';
import { nav, site, whatsappLink } from '../content.js';
import Icon from './Icon.jsx';

// Injetado pelo build (build.mjs) para o HTML do servidor e do cliente coincidirem
const BUILD_YEAR = typeof __BUILD_YEAR__ !== 'undefined' ? __BUILD_YEAR__ : new Date().getFullYear();

export default function Footer() {
  // Ano atualizado automaticamente: o HTML pré-renderizado sai com o ano do build
  // e, no navegador, o React troca pelo ano atual do visitante.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <p id="footer-title" className="site-footer__name">Kethelyn Gonçalves</p>
          <p className="site-footer__role">Psicóloga · {site.crp}</p>
          <p className="site-footer__note">Psicoterapia on-line para adolescentes e adultos, em todo o Brasil.</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="site-footer__links" role="list">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <ul className="site-footer__contact" role="list">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} /> WhatsApp {site.whatsappDisplay}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}><Icon name="mail" size={18} /> {site.email}</a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={18} /> Instagram
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="container">
      <div className="site-footer__alert" role="note">
        <Icon name="shield" size={20} />
        <p>
          Este espaço não realiza atendimento de urgência. Em situação de crise, ligue para o <strong>CVV (188)</strong>,
          disponível 24 horas, ou procure o <strong>SAMU (192)</strong> ou o pronto-socorro mais próximo.
        </p>
      </div>
      </div>

      <div className="container site-footer__legal">
        <p>© {year} Kethelyn Gonçalves · {site.crp}</p>
        <p>Atendimento on-line conforme as normas do Conselho Federal de Psicologia.</p>
      </div>
    </footer>
  );
}
