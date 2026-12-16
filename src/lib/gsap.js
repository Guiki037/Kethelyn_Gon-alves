import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

export const isBrowser = typeof window !== 'undefined';

if (isBrowser) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, DrawSVGPlugin, MotionPathPlugin);
  gsap.defaults({ ease: 'power3.out', duration: 1 });
  gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, DrawSVGPlugin, MotionPathPlugin };

const useIsoLayoutEffect = isBrowser ? useLayoutEffect : useEffect;

/** Breakpoints/condições usadas em todas as animações. */
export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 900px)',
  mobile: '(max-width: 899px)',
  finePointer: '(hover: hover) and (pointer: fine)',
};

/**
 * Executa animações GSAP com escopo no componente, usando gsap.matchMedia
 * para respeitar prefers-reduced-motion e breakpoints. Tudo é revertido
 * automaticamente no unmount ou quando a media query muda.
 */
export function useGsap(setup, scope, deps = []) {
  useIsoLayoutEffect(() => {
    if (!isBrowser) return undefined;
    const mm = gsap.matchMedia(scope);
    mm.add(MEDIA, (ctx) => setup(ctx.conditions, ctx) || undefined);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { useIsoLayoutEffect };
