import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile URL-bar show/hide must not trigger a full re-layout of every trigger (the main source of
  // jumps on phones).
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis = null;

/** Smooth scrolling (Lenis) synced with GSAP's ticker + ScrollTrigger. */
export async function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis;
  const { default: Lenis } = await import('lenis');
  lenis = new Lenis({
    lerp: 0.11, // frame-rate–independent inertia: feels smoother on trackpads + high-refresh screens
    wheelMultiplier: 1,
    prevent: (node) => !!node.closest?.('[data-lenis-prevent], .calendly-overlay, .calendly-popup'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(target, offset = 0) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el == null && target !== 0) return;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { offset, duration: 1.4 });
  } else {
    const top = el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start();
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
