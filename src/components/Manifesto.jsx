import { useRef } from 'react';
import { gsap, SplitText, useGsap } from '../lib/gsap.js';
import { manifesto, manifestoSecond } from '../content.js';

/**
 * Texto central revelado palavra a palavra conforme o scroll (scroll-linked).
 * No desktop a seção fica fixada (pin) enquanto a leitura acontece.
 */
export default function Manifesto() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop }) => {
      if (!motion) return;
      const q = gsap.utils.selector(ref);
      const split = SplitText.create(q('.manifesto__text')[0], { type: 'words', aria: 'auto' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: desktop ? 'top top' : 'top 70%',
          end: desktop ? '+=140%' : 'bottom 60%',
          scrub: 0.6,
          pin: desktop ? q('.manifesto__pin')[0] : false,
        },
      });
      tl.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.08, ease: 'none' })
        .fromTo(q('.manifesto__second'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2 }, '-=0.6')
        .fromTo(q('.manifesto__quote-mark'), { rotate: -12, yPercent: 20 }, { rotate: 0, yPercent: -20, ease: 'none', duration: tl.duration() }, 0);

      return () => split.revert();
    },
    ref,
  );

  return (
    <section ref={ref} id="abordagem" className="manifesto" aria-labelledby="manifesto-title">
      <div className="manifesto__pin">
        <div className="container manifesto__inner">
          <span className="manifesto__quote-mark" aria-hidden="true">“</span>
          <h2 id="manifesto-title" className="eyebrow">Sobre a psicoterapia on-line</h2>
          <p className="manifesto__text">{manifesto}</p>
          <p className="manifesto__second">{manifestoSecond}</p>
        </div>
      </div>
    </section>
  );
}
