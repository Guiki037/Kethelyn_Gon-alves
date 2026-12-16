import { useRef } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import { site, whatsappLink } from '../content.js';
import MagneticButton from './MagneticButton.jsx';

/** Chamada final: faixa de texto que desliza com o scroll + cartão em vidro sobre a foto em parallax. */
export default function Closing() {
  const ref = useRef(null);

  useGsap(
    ({ motion }) => {
      if (!motion) return;
      const q = gsap.utils.selector(ref);
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.fromTo(q('.marquee__row--a'), { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: st });
      gsap.fromTo(q('.marquee__row--b'), { xPercent: -35 }, { xPercent: 0, ease: 'none', scrollTrigger: st });
      gsap.fromTo(q('.closing__media img'), { yPercent: -12, scale: 1.15 }, { yPercent: 12, scale: 1.05, ease: 'none', scrollTrigger: st });
      gsap.from(q('.closing__card'), {
        y: 80, autoAlpha: 0, duration: 1.2,
        scrollTrigger: { trigger: q('.closing__card')[0], start: 'top 85%', toggleActions: 'play none none reverse' },
      });
    },
    ref,
  );

  const phrase = 'ouvir faz toda a diferença';

  return (
    <section ref={ref} className="closing" aria-labelledby="closing-title">
      <div className="marquee" aria-hidden="true">
        <p className="marquee__row marquee__row--a">{`${phrase} · `.repeat(4)}</p>
        <p className="marquee__row marquee__row--b">{`quando a mente pede atenção · `.repeat(4)}</p>
      </div>

      <div className="closing__stage">
        <div className="closing__media" aria-hidden="true">
          <picture>
            <source type="image/avif" srcSet="img/kethelyn-hero-1280.avif" />
            <source type="image/webp" srcSet="img/kethelyn-hero-1280.webp" />
            <img src="img/kethelyn-hero-1280.jpg" alt="" width="1280" height="732" loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="container closing__inner">
          <div className="closing__card glass">
            <h2 id="closing-title" className="h2">Dar o primeiro passo pode ser <em>só uma mensagem.</em></h2>
            <p>
              Envie uma mensagem para saber sobre horários, valores e como funciona a primeira sessão. A resposta vem
              diretamente da Kethelyn.
            </p>
            <div className="closing__actions">
              <MagneticButton href={whatsappLink()} external icon="chat" variant="solid">
                Conversar pelo WhatsApp
              </MagneticButton>
              <p className="closing__phone">
                <span className="sr-only">Telefone: </span>{site.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
