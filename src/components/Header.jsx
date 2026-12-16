import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap.js';
import { nav, site, whatsappLink } from '../content.js';
import Icon from './Icon.jsx';

export default function Header() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useGsap(
    ({ motion }) => {
      const el = ref.current;
      // Fundo de vidro mais denso após rolar + esconde ao descer / mostra ao subir.
      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
          el.classList.toggle('is-scrolled', self.scroll() > 40);
          if (!motion) return;
          const hide = self.direction === 1 && self.scroll() > 400 && !el.contains(document.activeElement);
          gsap.to(el, { yPercent: hide ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: true });
        },
      });
      if (motion) {
        gsap.from(el.querySelectorAll('[data-header-item]'), { y: -16, autoAlpha: 0, stagger: 0.06, duration: 0.8, delay: 0.5 });
      }
      return () => st.kill();
    },
    ref,
  );

  const close = () => setOpen(false);

  // Fecha o menu mobile com Esc e devolve o foco ao botão
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('.menu-toggle')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header ref={ref} className="site-header">
      <div className="site-header__bar glass">
        <a href="#inicio" className="brand" data-header-item onClick={close}>
          <span className="brand__mark" aria-hidden="true">KG</span>
          <span className="brand__text">
            <span className="brand__name">Kethelyn Gonçalves</span>
            <span className="brand__role">Psicóloga · {site.crp}</span>
          </span>
        </a>

        <nav id="menu-principal" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
          <ul>
            {nav.map((item) => (
              <li key={item.href} data-header-item>
                <a href={item.href} onClick={close}>{item.label}</a>
              </li>
            ))}
            <li data-header-item className="site-nav__cta">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="pill-link">
                <Icon name="chat" size={16} />
                Agendar
                <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
          data-header-item
        >
          <span className="menu-toggle__lines" aria-hidden="true" />
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>
    </header>
  );
}
