import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../../lib/motion';

export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
      },
    });
    return () => st.kill();
  }, []);
  return (
    <div className="fixed left-0 right-0 top-0 z-[55] h-[2px] bg-transparent" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-gold will-change-transform" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}
