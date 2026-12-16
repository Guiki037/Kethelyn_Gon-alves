import { useEffect, useRef, useState } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import { abroad, whatsappLink } from '../content.js';
import MagneticButton from './MagneticButton.jsx';

/** Relógio por fuso, só no navegador (no HTML pré-renderizado aparece "--:--"). */
function useClock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const fmt = (date, timeZone) =>
  new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone }).format(date);

/**
 * Brasileiros no exterior: um arco Brasil → Europa desenhado pelo scroll (DrawSVG),
 * quadro de horários ao vivo em vidro (parallax) e temas em "chips" com hover.
 */
export default function Abroad() {
  const ref = useRef(null);
  const now = useClock();

  useGsap(
    ({ motion, desktop }) => {
      if (!motion) return;
      const q = gsap.utils.selector(ref);
      const st = { trigger: ref.current, start: 'top 75%', end: 'center 40%', scrub: 0.8 };

      gsap.fromTo(q('.abroad__arc-path'), { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: st });
      gsap.from(q('.abroad__arc-label'), { autoAlpha: 0, y: 10, stagger: 0.4, scrollTrigger: st });

      if (desktop) {
        gsap.fromTo(q('.abroad__board'), { yPercent: 18 }, {
          yPercent: -14, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
      gsap.from(q('.abroad__point'), {
        y: 40, autoAlpha: 0, stagger: 0.12, duration: 1,
        scrollTrigger: { trigger: q('.abroad__points')[0], start: 'top 85%', toggleActions: 'play none none reverse' },
      });
      gsap.from(q('.chip'), {
        y: 20, autoAlpha: 0, scale: 0.9, stagger: 0.06, duration: 0.7, ease: 'back.out(2)',
        scrollTrigger: { trigger: q('.abroad__chips')[0], start: 'top 90%', toggleActions: 'play none none reverse' },
      });
    },
    ref,
  );

  return (
    <section ref={ref} id="no-exterior" className="abroad section" aria-labelledby="abroad-title">

      <div className="container">
        <div className="abroad__map" aria-hidden="true">
        <svg className="abroad__arc" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="abroad__arc-path" d="M40 212 C 320 40, 820 0, 1160 44" />
        </svg>
        <span className="abroad__arc-label abroad__arc-label--from" aria-hidden="true">Brasil</span>
        <span className="abroad__arc-label abroad__arc-label--to" aria-hidden="true">Europa</span>
        </div>
      </div>

      <div className="container abroad__grid">
        <div className="abroad__intro">
          <p className="eyebrow">Brasileiros no exterior</p>
          <h2 id="abroad-title" className="h2">
            Longe de casa, <em>perto de quem entende.</em>
          </h2>
          <p className="abroad__lead">{abroad.lead}</p>

          <ul className="abroad__points" role="list">
            {abroad.points.map((p) => (
              <li key={p.title} className="abroad__point">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>

          <div className="abroad__cta">
            <MagneticButton
              href={whatsappLink('Olá, Kethelyn! Moro fora do Brasil e gostaria de saber mais sobre a psicoterapia on-line.')}
              external
              icon="chat"
            >
              Moro fora e quero conversar
            </MagneticButton>
          </div>
        </div>

        <aside className="abroad__board glass" aria-labelledby="board-title">
          <p id="board-title" className="abroad__board-title">Agora, em alguns fusos</p>
          <ul className="abroad__clocks" role="list">
            {abroad.cities.map((c) => (
              <li key={c.city} className={c.tz === 'America/Sao_Paulo' ? 'is-home' : ''}>
                <span className="abroad__city">{c.city}</span>
                <span className="abroad__dots" aria-hidden="true" />
                <time className="abroad__time" aria-live="off">{now ? fmt(now, c.tz) : '--:--'}</time>
              </li>
            ))}
          </ul>
          <p className="abroad__board-note">Os horários das sessões são combinados no seu fuso.</p>

          <p className="abroad__chips-title">Temas comuns para quem mora fora</p>
          <ul className="abroad__chips" role="list">
            {abroad.themes.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
