import { useRef } from 'react';
import { gsap, ScrollTrigger, useGsap } from '../lib/gsap.js';
import { principles } from '../content.js';
import Icon from './Icon.jsx';

/**
 * Coluna da esquerda fica "sticky" (CSS position: sticky) com retrato em parallax;
 * a lista da direita ativa cada princípio conforme ele cruza o centro da tela.
 */
export default function Principles() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop }) => {
      const q = gsap.utils.selector(ref);
      const items = q('.principle');

      // Destaque do item ativo (funciona também com movimento reduzido: só troca classe)
      const triggers = items.map((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: 'top 60%',
          end: 'bottom 40%',
          toggleClass: { targets: item, className: 'is-active' },
        }),
      );

      // Sticky via ScrollTrigger pin (position: sticky não funciona dentro do ScrollSmoother)
      if (desktop) {
        const sticky = q('.principles__sticky')[0];
        const list = q('.principles__list-wrap')[0];
        triggers.push(
          ScrollTrigger.create({
            trigger: q('.principles__grid')[0],
            start: 'top 110px',
            end: () => `+=${Math.max(0, list.offsetHeight - sticky.offsetHeight)}`,
            pin: sticky,
            pinSpacing: false,
            invalidateOnRefresh: true,
          }),
        );
      }

      if (motion) {
        gsap.fromTo(q('.principles__progress span'), { scaleY: 0 }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: q('.principles__list')[0], start: 'top 60%', end: 'bottom 60%', scrub: true },
        });
        if (desktop) {
          gsap.fromTo(q('.principles__portrait img'), { yPercent: -10, scale: 1.15 }, {
            yPercent: 10, scale: 1.05, ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
        items.forEach((item) => {
          gsap.from(item, {
            y: 60, autoAlpha: 0, duration: 1.1,
            scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none reverse' },
          });
        });
      }
      return () => triggers.forEach((t) => t.kill());
    },
    ref,
  );

  return (
    <section ref={ref} className="principles section" aria-labelledby="principles-title">
      <div className="container principles__grid">
        <div className="principles__sticky">
          <p className="eyebrow">O que guia o processo</p>
          <h2 id="principles-title" className="h2">
            Um espaço seguro para <em>ser escutada(o)</em> por inteiro.
          </h2>
          <figure className="principles__portrait">
            <picture>
              <source type="image/webp" srcSet="img/kethelyn-retrato.webp" />
              <img
                src="img/kethelyn-retrato.jpg"
                alt="Retrato de Kethelyn Gonçalves com as mãos apoiadas no queixo, olhando pela janela"
                width="560"
                height="692"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        </div>

        <div className="principles__list-wrap">
          <div className="principles__progress" aria-hidden="true"><span /></div>
          <ul className="principles__list" role="list">
            {principles.map((p) => (
              <li key={p.title} className="principle">
                <span className="principle__icon"><Icon name={p.icon} size={26} /></span>
                <h3 className="principle__title">{p.title}</h3>
                <p className="principle__text">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
