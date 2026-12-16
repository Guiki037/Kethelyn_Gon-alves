import { useRef } from 'react';
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap.js';
import { steps } from '../content.js';

/** Linha do tempo: a linha é "desenhada" pelo scroll e cada etapa entra ao cruzá-la. */
export default function Process() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop }) => {
      const q = gsap.utils.selector(ref);
      // Coluna de título fixa (sticky) enquanto a linha do tempo rola
      if (desktop) {
        const aside = q('.process__aside')[0];
        const list = q('.timeline')[0];
        ScrollTrigger.create({
          trigger: q('.process__grid')[0],
          start: 'top 120px',
          end: () => `+=${Math.max(0, list.offsetHeight - aside.offsetHeight)}`,
          pin: aside,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }
      if (!motion) return;
      gsap.fromTo(q('.timeline__line span'), { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: q('.timeline')[0], start: 'top 65%', end: 'bottom 65%', scrub: true },
      });
      q('.step').forEach((step) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 72%', toggleActions: 'play none none reverse' } });
        tl.from(step.querySelector('.step__dot'), { scale: 0, duration: 0.6, ease: 'back.out(3)' })
          .from(step.querySelector('.step__body'), { x: 50, autoAlpha: 0, duration: 1 }, 0.1)
          .from(step.querySelector('.step__index'), { yPercent: 100, autoAlpha: 0, duration: 1 }, 0);
      });
    },
    ref,
  );

  return (
    <section ref={ref} id="como-funciona" className="process section" aria-labelledby="process-title">
      <div className="container process__grid">
        <div className="process__aside">
          <p className="eyebrow">Como funciona</p>
          <h2 id="process-title" className="h2">Do primeiro contato às sessões, <em>sem pressa.</em></h2>
          <p className="process__lead">
            O atendimento acontece por videochamada, em plataforma segura. Você só precisa de um lugar reservado e
            uma conexão estável.
          </p>
        </div>

        <div className="timeline">
          <span className="timeline__line" aria-hidden="true"><span /></span>
          <ol className="timeline__list">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__dot" aria-hidden="true" />
              <span className="step__index" aria-hidden="true">Etapa {i + 1}</span>
              <div className="step__body">
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
