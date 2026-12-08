import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Site-wide ambient background: slowly drifting colour glows + a faint grid.
 * CSS keyframes handle the idle drift; GSAP adds a scroll-linked parallax on wrappers
 * (so the two transforms never fight). Transform/opacity only → compositor-friendly.
 */
export default function Backdrop() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Parallax only on desktop-class devices; phones get a static ambient light.
    if (!window.matchMedia('(min-width: 768px) and (hover: hover)').matches) return;
    const ctx = gsap.context(() => {
      const st = { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 1.5 };
      gsap.to('.bd-w1', { yPercent: 60, xPercent: -20, ease: 'none', scrollTrigger: st });
      gsap.to('.bd-w2', { yPercent: -50, xPercent: 25, ease: 'none', scrollTrigger: { ...st } });
      gsap.to('.bd-w3', { yPercent: -80, ease: 'none', scrollTrigger: { ...st } });
      gsap.to('.bd-grid', { yPercent: -12, ease: 'none', scrollTrigger: { ...st } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bd-grid absolute inset-x-0 top-0 h-[130%]" />
      <div className="bd-w1 absolute -right-[15vmax] -top-[10vmax]">
        <div className="bd-orb bd-orb-gold" />
      </div>
      <div className="bd-w2 absolute -left-[20vmax] top-[40vh]">
        <div className="bd-orb bd-orb-violet" />
      </div>
      <div className="bd-w3 absolute bottom-[-30vmax] right-[10vw] hidden md:block">
        <div className="bd-orb bd-orb-teal" />
      </div>
    </div>
  );
}
