import React, { useEffect, useRef } from 'react';
import { gsap, isFinePointer, prefersReducedMotion } from '../../lib/motion';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const d = dot.current;
    const r = ring.current;
    d.style.display = r.style.display = 'block';
    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const move = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const hit = e.target.closest?.('a, button, [data-cursor], input, textarea, summary, .coin-layer.is-interactive, .coin-layer.is-parked');
      r.classList.toggle('is-hover', !!hit);
    };
    const tick = (_t, dtMs) => {
      const k = 1 - Math.pow(1 - 0.2, Math.min(dtMs, 50) / 16.67);
      ringPos.x += (pos.x - ringPos.x) * k;
      ringPos.y += (pos.y - ringPos.y) * k;
      r.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" style={{ display: 'none' }} aria-hidden="true" />
      <div ref={ring} className="cursor-ring" style={{ display: 'none' }} aria-hidden="true" />
    </>
  );
}
