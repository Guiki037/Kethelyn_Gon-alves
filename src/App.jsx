import { gsap, ScrollSmoother, ScrollTrigger, isBrowser, MEDIA, useIsoLayoutEffect } from './lib/gsap.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Manifesto from './components/Manifesto.jsx';
import Principles from './components/Principles.jsx';
import Topics from './components/Topics.jsx';
import Abroad from './components/Abroad.jsx';
import Process from './components/Process.jsx';
import Audience from './components/Audience.jsx';
import Faq from './components/Faq.jsx';
import Closing from './components/Closing.jsx';
import Footer from './components/Footer.jsx';

/**
 * Cria o ScrollSmoother ANTES dos ScrollTriggers dos filhos
 * (este componente é o primeiro filho, então seu layout effect roda primeiro).
 * Desligado em telas touch e com prefers-reduced-motion.
 */
function SmoothScroll() {
  useIsoLayoutEffect(() => {
    if (!isBrowser) return undefined;
    const mm = gsap.matchMedia();
    mm.add(`${MEDIA.motion} and ${MEDIA.finePointer}`, () => {
      const smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.1,
        smoothTouch: false,
      });
      return () => smoother.kill();
    });

    // Links âncora: rolagem suave + foco no destino (acessibilidade de teclado/leitor de tela)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const target = id.length > 1 && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const smoother = ScrollSmoother.get();
      const reduce = window.matchMedia(MEDIA.reduce).matches;
      if (smoother) smoother.scrollTo(target, !reduce, 'top 80px');
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      try { history.replaceState(null, '', id); } catch { /* sandbox */ }
    };
    document.addEventListener('click', onClick);

    // Recalcula posições quando as fontes terminarem de carregar
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener('click', onClick);
      mm.revert();
    };
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="conteudo" tabIndex={-1}>
            <Hero />
            <Manifesto />
            <Principles />
            <Topics />
            <Abroad />
            <Process />
            <Audience />
            <Faq />
            <Closing />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
