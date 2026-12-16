import { useRef } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import { audiences, whatsappLink } from '../content.js';
import Icon from './Icon.jsx';

/** Dois cartões em vidro com parallax em velocidades diferentes e hover com brilho seguindo o cursor. */
export default function Audience() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop, finePointer }) => {
      const q = gsap.utils.selector(ref);
      const cleanups = [];
      if (motion && desktop) {
        q('.audience-card').forEach((card, i) => {
          gsap.fromTo(card, { yPercent: i ? 22 : 8 }, {
            yPercent: i ? -12 : -4, ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
        gsap.to(q('.audience__bg-word'), {
          xPercent: -30, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
      if (finePointer) {
        q('.audience-card').forEach((card) => {
          const move = (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--gx', `${e.clientX - r.left}px`);
            card.style.setProperty('--gy', `${e.clientY - r.top}px`);
          };
          card.addEventListener('pointermove', move);
          cleanups.push(() => card.removeEventListener('pointermove', move));
        });
      }
      return () => cleanups.forEach((fn) => fn());
    },
    ref,
  );

  return (
    <section ref={ref} className="audience section" aria-labelledby="audience-title">
      <span className="audience__bg-word" aria-hidden="true">escuta · cuidado · escuta</span>
      <div className="container">
        <p className="eyebrow">Para quem é</p>
        <h2 id="audience-title" className="h2 audience__title">Atendimento para <em>adolescentes</em> e <em>adultos.</em></h2>
        <div className="audience__grid">
          {audiences.map((a) => (
            <article key={a.title} className="audience-card glass">
              <h3 className="audience-card__title">{a.title}</h3>
              <p className="audience-card__text">{a.text}</p>
              <a
                className="audience-card__link"
                href={whatsappLink(`Olá, Kethelyn! Gostaria de saber mais sobre o atendimento para ${a.title.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Conversar sobre o atendimento para {a.title.toLowerCase()}
                <Icon name="arrow" size={18} />
                <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
