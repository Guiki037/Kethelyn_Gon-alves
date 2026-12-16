import { useRef } from 'react';
import { gsap, SplitText, useGsap } from '../lib/gsap.js';
import { site, tagline, whatsappLink } from '../content.js';
import MagneticButton from './MagneticButton.jsx';
import Icon from './Icon.jsx';

export default function Hero() {
  const ref = useRef(null);

  useGsap(
    ({ motion, desktop }) => {
      const q = gsap.utils.selector(ref);
      document.documentElement.classList.remove('is-preload');
      if (!motion) return;

      // 1) Entrada orquestrada (page-load)
      const name = SplitText.create(q('.hero__name-first')[0], { type: 'chars', mask: 'chars', aria: 'auto' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.4 } });
      tl.from(q('.hero__media img'), { scale: 1.18, duration: 2.4, ease: 'power2.out' }, 0)
        .from(q('.hero__media'), { autoAlpha: 0, duration: 1.6, ease: 'power1.out' }, 0)
        .from(q('[data-hero="eyebrow"]'), { y: 20, autoAlpha: 0 }, 0.3)
        .from(name.chars, { yPercent: 115, stagger: 0.045 }, 0.35)
        .from(q('.hero__name-rule'), { scaleX: 0, transformOrigin: 'left center', duration: 1.6 }, 0.7)
        .from(q('.hero__name-last'), { letterSpacing: '0.1em', autoAlpha: 0, duration: 1.8 }, 0.8)
        .from(q('[data-hero="tagline"]'), { y: 30, autoAlpha: 0 }, 1)
        .from(q('[data-hero="cta"] > *'), { y: 24, autoAlpha: 0, stagger: 0.1 }, 1.15)
        .from(q('.hero__card'), { y: 60, autoAlpha: 0, rotate: -3, duration: 1.6 }, 1.25)
        .from(q('.hero__scroll'), { autoAlpha: 0, y: -10 }, 1.6);

      // 2) Parallax ligado ao scroll (scroll-linked)
      const scrub = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(q('.hero__media img'), { yPercent: desktop ? 14 : 8, scale: 1.08, ease: 'none', scrollTrigger: scrub });
      gsap.to(q('.hero__content'), { yPercent: -28, autoAlpha: 0.15, ease: 'none', scrollTrigger: scrub });
      gsap.to(q('.hero__card'), { yPercent: desktop ? -140 : -60, ease: 'none', scrollTrigger: scrub });
      gsap.to(q('.hero__orb'), { yPercent: 60, ease: 'none', scrollTrigger: scrub });

      return () => name.revert();
    },
    ref,
  );

  return (
    <section ref={ref} id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <picture>
          <source type="image/avif" srcSet="img/kethelyn-hero-860.avif 860w, img/kethelyn-hero-1280.avif 1280w" sizes="100vw" />
          <source type="image/webp" srcSet="img/kethelyn-hero-860.webp 860w, img/kethelyn-hero-1280.webp 1280w" sizes="100vw" />
          <img
            src="img/kethelyn-hero-1280.jpg"
            alt="Kethelyn Gonçalves, psicóloga, sorrindo sentada perto de uma janela iluminada"
            width="1280"
            height="732"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <span className="hero__orb" aria-hidden="true" />

      <div className="hero__content container">
        <p className="eyebrow" data-hero="eyebrow">Psicoterapia on-line · Adolescentes e adultos</p>

        <h1 id="hero-title" className="hero__name">
          <span className="hero__name-first">Kethelyn</span>
          <span className="hero__name-row">
            <span className="hero__name-last">Gonçalves</span>
            <span className="hero__name-rule" aria-hidden="true" />
          </span>
          <span className="sr-only">, psicóloga — atendimento psicológico on-line</span>
        </h1>

        <p className="hero__tagline" data-hero="tagline">{tagline}</p>

        <div className="hero__cta" data-hero="cta">
          <MagneticButton href={whatsappLink()} external icon="chat">
            Agendar primeira conversa
          </MagneticButton>
          <a href="#abordagem" className="text-link">
            Conhecer a abordagem <Icon name="arrowDown" size={16} />
          </a>
        </div>
      </div>

      <aside className="hero__card glass" aria-label="Resumo do atendimento">
        <span className="hero__card-icon"><Icon name="video" size={20} /></span>
        <div>
          <p className="hero__card-title">Atendimento 100% on-line</p>
          <p className="hero__card-text">Sessões por videochamada, de onde você estiver.</p>
        </div>
        <p className="hero__card-crp">{site.crp}</p>
      </aside>

      <div className="hero__scroll" aria-hidden="true">
        <span>Role</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
