import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger };

export const staggerReveal = (
  target: string | Element,
  options: { y?: number; stagger?: number; trigger?: Element | string } = {},
) => {
  if (prefersReducedMotion()) return;
  const { y = 34, stagger = 0.1, trigger } = options;
  gsap.fromTo(
    target,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      stagger,
      ease: 'power3.out',
      scrollTrigger: trigger ? { trigger, start: 'top 85%', once: true } : undefined,
    },
  );
};

export const imageReveal = (target: string | Element) => {
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    target,
    { clipPath: 'inset(0 0 100% 0)' },
    {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.15,
      ease: 'power4.out',
      scrollTrigger: { trigger: target as Element, start: 'top 88%', once: true },
    },
  );
};
