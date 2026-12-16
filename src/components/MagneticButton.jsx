import { useRef } from 'react';
import { gsap, useGsap } from '../lib/gsap.js';
import Icon from './Icon.jsx';

/**
 * Botão-link em vidro (glassmorphism) com efeito magnético no hover.
 * O efeito só roda em ponteiro fino e sem prefers-reduced-motion.
 */
export default function MagneticButton({ href, children, icon = 'chat', variant = 'glass', external = false, className = '', ...rest }) {
  const ref = useRef(null);

  useGsap(
    ({ motion, finePointer }) => {
      if (!motion || !finePointer) return;
      const el = ref.current;
      const label = el.querySelector('.btn__inner');
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
      const lxTo = gsap.quickTo(label, 'x', { duration: 0.6, ease: 'power3.out' });
      const lyTo = gsap.quickTo(label, 'y', { duration: 0.6, ease: 'power3.out' });

      const move = (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * 0.22); yTo(dy * 0.3); lxTo(dx * 0.08); lyTo(dy * 0.1);
        el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      };
      const leave = () => { xTo(0); yTo(0); lxTo(0); lyTo(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    ref,
  );

  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <a ref={ref} href={href} className={`btn btn--${variant} ${className}`} {...ext} {...rest}>
      <span className="btn__inner">
        {icon && <Icon name={icon} size={18} />}
        <span>{children}</span>
      </span>
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  );
}
