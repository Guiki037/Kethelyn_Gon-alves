import { useRef } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import { faqs } from '../content.js';
import Icon from './Icon.jsx';

/** Perguntas frequentes com <details>/<summary> nativos: acessíveis por teclado e leitores de tela sem JS. */
export default function Faq() {
  const ref = useRef(null);

  useGsap(
    ({ motion }) => {
      if (!motion) return;
      const q = gsap.utils.selector(ref);
      gsap.from(q('.faq__item'), {
        y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.9,
        scrollTrigger: { trigger: q('.faq__list')[0], start: 'top 80%' },
      });
      // Animação suave do conteúdo ao abrir
      const onToggle = (e) => {
        const d = e.currentTarget;
        if (d.open) gsap.from(d.querySelector('.faq__answer'), { height: 0, autoAlpha: 0, duration: 0.5, ease: 'power2.out', clearProps: 'height' });
      };
      const items = q('.faq__item');
      items.forEach((d) => d.addEventListener('toggle', onToggle));
      return () => items.forEach((d) => d.removeEventListener('toggle', onToggle));
    },
    ref,
  );

  return (
    <section ref={ref} id="duvidas" className="faq section" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div>
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 id="faq-title" className="h2">Antes de <em>começar.</em></h2>
        </div>
        <div className="faq__list">
          {faqs.map((f) => (
            <details key={f.q} className="faq__item">
              <summary>
                <span>{f.q}</span>
                <span className="faq__icon"><Icon name="plus" size={18} /></span>
              </summary>
              <div className="faq__answer"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
