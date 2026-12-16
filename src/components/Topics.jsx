import { useRef } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import { topics } from '../content.js';
import TopicFigure from './TopicFigure.jsx';

/**
 * Scroll horizontal fixado (pin + scrub) no desktop.
 * No mobile ou com movimento reduzido vira um carrossel nativo com scroll-snap,
 * navegável por teclado (região com tabindex).
 */
export default function Topics() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop }) => {
      const section = ref.current;
      const q = gsap.utils.selector(ref);
      if (!motion || !desktop) {
        section.classList.remove('is-horizontal');
        // Mobile: figuras desenhadas quando o card aparece no carrossel
        if (motion) {
          q('.topic__figure').forEach((fig) => {
            gsap.from(fig.querySelectorAll('path, circle, ellipse, rect'), {
              drawSVG: '0%', duration: 1.6, stagger: 0.12, ease: 'power2.inOut',
              scrollTrigger: { trigger: fig, scroller: q('.topics__viewport')[0], horizontal: true, start: 'left 90%' },
            });
          });
        }
        return;
      }
      section.classList.add('is-horizontal');
      const track = q('.topics__track')[0];
      const distance = () => track.scrollWidth - document.documentElement.clientWidth;

      const scrollTween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: q('.topics__pin')[0],
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(q('.topics__bar span'), { scaleX: self.progress }),
        },
      });

      // Animações internas dos cards, sincronizadas ao movimento horizontal (containerAnimation)
      q('.topic').forEach((card) => {
        const fig = card.querySelector('.topic__figure');
        if (!fig) return;
        gsap.fromTo(fig, { xPercent: 30 }, {
          xPercent: -30, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left right', end: 'right left', scrub: true },
        });
        gsap.fromTo(fig.querySelectorAll('path, circle, ellipse, rect'), { drawSVG: '0%' }, {
          drawSVG: '100%', ease: 'none', stagger: 0.1,
          scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left 95%', end: 'left 45%', scrub: true },
        });
        gsap.from(card, {
          rotate: 4, y: 60, autoAlpha: 0.2, ease: 'power2.out',
          scrollTrigger: { trigger: card, containerAnimation: scrollTween, start: 'left 95%', end: 'left 60%', scrub: true },
        });
      });
      gsap.to(q('.topics__orb'), {
        xPercent: -120, ease: 'none',
        scrollTrigger: { trigger: q('.topics__pin')[0], start: 'top top', end: () => `+=${distance()}`, scrub: true },
      });

      return () => section.classList.remove('is-horizontal');
    },
    ref,
  );

  return (
    <section ref={ref} id="temas" className="topics" aria-labelledby="topics-title">
      <div className="topics__pin">
        <span className="topics__glow" aria-hidden="true"><span className="topics__orb" /></span>
        <div className="container topics__head">
          <div>
            <p className="eyebrow">Temas que podem ser trabalhados</p>
            <h2 id="topics-title" className="h2">O que te trouxe até aqui <em>importa.</em></h2>
          </div>
          <p className="topics__lead">
            Cada pessoa chega com uma história. Estes são alguns dos temas mais comuns na clínica.
          </p>
        </div>

        <div className="topics__viewport" tabIndex={0} role="region" aria-label="Lista de temas trabalhados na terapia (role para o lado)">
          <ul className="topics__track" role="list">
            {topics.map((t) => (
              <li key={t.title} className="topic glass">
                <TopicFigure name={t.figure} className="topic__figure" />
                <h3 className="topic__title">{t.title}</h3>
                <p className="topic__text">{t.text}</p>
              </li>
            ))}
            <li className="topic topic--end">
              <p>e o que mais <br />precisar de escuta.</p>
            </li>
          </ul>
        </div>

        <div className="container">
          <div className="topics__bar" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
