import React, { useEffect, useRef } from 'react';
import Coin from './Coin';
import { gsap, ScrollTrigger, prefersReducedMotion, isFinePointer, scrollToTarget } from '../../lib/motion';

const BASE = 360; // coin DOM diameter; it is only ever scaled down, so it stays crisp

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;
const mixPos = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), s: mix(a.s, b.s, t) });

/**
 * A fixed-position coin that travels between `[data-coin-anchor]` elements as the page scrolls.
 * - When an anchor sits near the viewport centre, the coin locks onto it (size + position).
 * - Across long gaps it parks as a small spinning coin in the corner (a scroll indicator).
 * - On the anchor named "play" it becomes interactive: drag to spin, click/tap to flip.
 */
export default function CoinStage() {
  const layerRef = useRef(null);
  const coinRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    const coin = coinRef.current;
    if (!layer || !coin) return;

    const reduced = prefersReducedMotion();
    const sheens = coin.querySelectorAll('.coin-sheen');
    const fine = isFinePointer();

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let anchors = [];

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const sy = window.scrollY;
      anchors = Array.from(document.querySelectorAll('[data-coin-anchor]'))
        .map((el) => {
          const r = el.getBoundingClientRect();
          if (r.width < 4 || r.height < 4) return null; // hidden at this breakpoint
          return {
            name: el.dataset.coinAnchor,
            docY: r.top + sy + r.height / 2,
            x: r.left + r.width / 2,
            s: Math.min(r.width, r.height),
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.docY - b.docY);
    };

    const park = () => {
      const small = vw < 768;
      const s = small ? 46 : 62;
      const m = small ? 18 : 28;
      return { x: vw - m - s / 2, y: vh - m - s / 2, s };
    };

    // User-driven rotation (playground)
    const user = { ry: 0, rx: 0, v: 0, jump: 0, dragging: false, settling: false, flips: 0 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Displayed (smoothed) state; starts small + spun for an entrance
    const cur = { x: vw * 0.75, y: vh * 0.45, s: 0, ry: -540, rx: 0, op: 0 };
    let mode = 'anchor';
    let nearHero = 0;
    let lastAnchorIdx = 0;

    const target = () => {
      const sy = window.scrollY;
      const c = sy + vh / 2;
      const P = park();
      const view = (a) => ({ x: a.x, y: a.docY - sy, s: a.s });

      if (!anchors.length) return { ...P, ry: sy * 0.4, mode: 'park' };

      const first = anchors[0];
      const last = anchors[anchors.length - 1];
      nearHero = first.name === 'hero' ? clamp01(1 - Math.abs(c - first.docY) / (vh * 0.6)) : 0;

      if (c <= first.docY) {
        lastAnchorIdx = 0;
        return { ...view(first), ry: 0, mode: 'anchor', anchor: first };
      }

      if (c >= last.docY) {
        const i = anchors.length - 1;
        lastAnchorIdx = i;
        const p = c - last.docY;
        const L = vh * 0.7;
        const t = easeInOut(clamp01(p / L));
        const pos = mixPos(view(last), P, t);
        const ry = i * 180 + (reduced ? 0 : Math.max(0, p - L) * 0.35);
        return { ...pos, ry, mode: t >= 1 ? 'park' : 'anchor', anchor: t < 0.15 ? last : null };
      }

      let i = 0;
      while (i < anchors.length - 1 && anchors[i + 1].docY < c) i++;
      lastAnchorIdx = i;
      const A = anchors[i];
      const B = anchors[i + 1];
      const d = B.docY - A.docY;
      const p = c - A.docY;
      const spins = reduced ? 0 : Math.max(0, Math.round(d / vh) - 1);
      const ry = i * 180 + easeInOut(clamp01(p / d)) * (180 + 360 * spins);

      if (d < vh * 1.6) {
        const t = easeInOut(clamp01(p / d));
        return { ...mixPos(view(A), view(B), t), ry, mode: 'anchor', anchor: t < 0.1 ? A : t > 0.9 ? B : null };
      }
      const L = Math.min(vh * 0.75, d / 2);
      if (p < L) {
        const t = easeInOut(p / L);
        return { ...mixPos(view(A), P, t), ry, mode: 'anchor', anchor: t < 0.1 ? A : null };
      }
      if (p > d - L) {
        const t = easeInOut((p - (d - L)) / L);
        return { ...mixPos(P, view(B), t), ry, mode: 'anchor', anchor: t > 0.9 ? B : null };
      }
      return { ...P, ry, mode: 'park' };
    };

    const setMode = (next, interactive) => {
      layer.classList.toggle('is-parked', next === 'park');
      layer.classList.toggle('is-interactive', !!interactive);
      layer.setAttribute('title', next === 'park' ? 'Play with the coin' : interactive ? 'Drag to spin · click to flip' : '');
    };

    let interactive = false;
    let time = 0;

    const tick = (_t, deltaMs) => {
      const dt = Math.min(deltaMs, 50) / 16.67;
      time += deltaMs / 1000;
      const T = target();
      const wasInteractive = interactive;
      interactive = T.anchor?.name === 'play';
      if (T.mode !== mode || interactive !== wasInteractive) {
        mode = T.mode;
        setMode(mode, interactive);
      }

      // Pointer tilt (hero only)
      pointer.x += (pointer.tx - pointer.x) * 0.08 * dt;
      pointer.y += (pointer.ty - pointer.y) * 0.08 * dt;
      const tiltY = pointer.x * 28 * nearHero;
      const tiltX = -pointer.y * 20 * nearHero;

      // Inertia + snap-to-face in the playground
      if (!user.dragging && !user.settling && Math.abs(user.v) > 0.05) {
        user.ry += user.v * dt;
        user.v *= Math.pow(0.94, dt);
        if (Math.abs(user.v) <= 0.6 && !user.settling) settle();
      }

      const k = 1 - Math.pow(1 - 0.16, dt);
      cur.x += (T.x - cur.x) * k;
      cur.y += (T.y - cur.y) * k;
      cur.s += (T.s - cur.s) * k;
      cur.ry += (T.ry + user.ry + tiltY - cur.ry) * (1 - Math.pow(1 - 0.12, dt));
      cur.rx += (tiltX + user.rx - cur.rx) * k;
      cur.op += (1 - cur.op) * k;

      const bob = reduced || mode === 'park' ? 0 : Math.sin(time * 1.3) * 6;
      const wobble = reduced ? 0 : Math.sin(time * 0.9) * 4;
      const scale = Math.max(cur.s, 0.001) / BASE;

      layer.style.opacity = cur.op.toFixed(3);
      layer.style.transform = `translate3d(${(cur.x - BASE / 2).toFixed(2)}px, ${(cur.y - BASE / 2 + bob + user.jump).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      coin.style.transform = `rotateX(${(cur.rx + wobble).toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      const sheen = `translate3d(${(Math.sin((cur.ry * Math.PI) / 180) * 55).toFixed(1)}%, 0, 0)`;
      for (let i = 0; i < sheens.length; i++) sheens[i].style.transform = sheen;
    };

    const faceOf = (deg) => {
      const n = ((deg % 360) + 360) % 360;
      return n < 90 || n > 270 ? 'heads' : 'tails';
    };

    const emitResult = () => {
      const base = lastAnchorIdx * 180;
      window.dispatchEvent(
        new CustomEvent('coin:result', { detail: { face: faceOf(base + user.ry), flips: user.flips } })
      );
    };

    function settle() {
      user.settling = true;
      const snapped = Math.round(user.ry / 180) * 180;
      gsap.to(user, {
        ry: snapped,
        v: 0,
        duration: 0.9,
        ease: 'elastic.out(1, 0.6)',
        onComplete: () => {
          user.settling = false;
          user.flips += 1;
          emitResult();
        },
      });
    }

    const flip = () => {
      gsap.killTweensOf(user);
      user.v = 0;
      user.settling = true;
      const halfTurns = 6 + Math.floor(Math.random() * 6); // 6..11 half turns → random face
      const end = Math.round(user.ry / 180) * 180 + halfTurns * 180;
      const tl = gsap.timeline({
        onComplete: () => {
          user.settling = false;
          user.flips += 1;
          emitResult();
        },
      });
      tl.to(user, { ry: end, duration: 1.5, ease: 'power3.out' }, 0)
        .to(user, { rx: 25, duration: 0.5, ease: 'power2.out' }, 0)
        .to(user, { rx: 0, duration: 1, ease: 'elastic.out(1,0.5)' }, 0.5)
        .to(user, { jump: -(vh * 0.22), duration: 0.55, ease: 'power2.out' }, 0)
        .to(user, { jump: 0, duration: 0.9, ease: 'bounce.out' }, 0.55);
    };

    // Pointer interaction
    let down = null;
    const onPointerDown = (e) => {
      if (mode === 'park') return;
      if (!interactive) return;
      down = { x: e.clientX, y: e.clientY, last: e.clientX, moved: 0 };
      user.dragging = true;
      gsap.killTweensOf(user, 'ry,v');
      user.settling = false;
      layer.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (fine) {
        pointer.tx = (e.clientX / vw - 0.5) * 2;
        pointer.ty = (e.clientY / vh - 0.5) * 2;
      }
      if (!down) return;
      const dx = e.clientX - down.last;
      down.last = e.clientX;
      down.moved += Math.abs(dx);
      user.ry += dx * 0.7;
      user.v = dx * 0.7;
    };
    const onPointerUp = () => {
      if (!down) return;
      const wasClick = down.moved < 6;
      down = null;
      user.dragging = false;
      if (wasClick) flip();
      else if (Math.abs(user.v) <= 0.6) settle();
    };
    const onClick = () => {
      if (mode === 'park') scrollToTarget('#playground');
    };

    layer.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    layer.addEventListener('click', onClick);

    // Measuring
    let raf = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    ScrollTrigger.addEventListener('refresh', measure);
    window.addEventListener('resize', scheduleMeasure);
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(document.body);
    document.fonts?.ready.then(scheduleMeasure);

    layer.classList.remove('is-hidden');
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(user);
      cancelAnimationFrame(raf);
      ro.disconnect();
      ScrollTrigger.removeEventListener('refresh', measure);
      window.removeEventListener('resize', scheduleMeasure);
      layer.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      layer.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div ref={layerRef} className="coin-layer is-hidden" style={{ width: BASE, height: BASE, opacity: 0 }} aria-hidden="true">
      <div className="coin-glow" />
      <div className="coin-scene absolute inset-0">
        <Coin coinRef={coinRef} />
      </div>
      <div className="coin-shadow" />
    </div>
  );
}
