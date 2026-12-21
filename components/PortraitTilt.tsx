'use client';
// Mueve la foto de la home en 3D: sigue el mouse cuando está cerca y, si no, se balancea sola.
// Escribe --mx y --my (de -1 a 1) en el .portrait que lo contiene; el CSS hace el resto.
import { useEffect, useRef } from 'react';

export default function PortraitTilt() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current?.closest<HTMLElement>('.portrait');
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, last = 0, raf = 0;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 0.9));
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 0.9));
      last = performance.now();
    };
    const tick = (t: number) => {
      if (t - last > 2500) { tx = Math.sin(t / 1300) * 0.7; ty = Math.cos(t / 1700) * 0.5; }
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      el.style.setProperty('--mx', x.toFixed(3)); el.style.setProperty('--my', y.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    // Solo anima mientras la foto está en pantalla: al bajar por la página deja de gastar batería.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);
  return <span ref={ref} hidden />;
}
