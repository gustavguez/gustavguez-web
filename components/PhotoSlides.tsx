'use client';
// Carrusel de fotos para la hero de /angular/: pasa solo cada 5 s, se pausa al pasar el mouse
// y respeta "reducir movimiento". Los puntos de abajo permiten elegir la foto.
import { useEffect, useState } from 'react';

export type Slide = { src: string; alt: string; pos?: string };

export default function PhotoSlides({ slides, label }: { slides: Slide[]; label: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  return (
    <div className="speaker-photo slides" role="region" aria-roledescription="carousel" aria-label={label}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, n) => (
        <img key={s.src} src={s.src} alt={s.alt} aria-hidden={n !== i} className={n === i ? 'on' : undefined}
          style={s.pos ? { objectPosition: s.pos } : undefined} loading={n === 0 ? 'eager' : 'lazy'} />
      ))}
      {slides.length > 1 && <div className="slides-dots">
        {slides.map((s, n) => (
          <button key={s.src} type="button" aria-label={`${n + 1} / ${slides.length}`} aria-current={n === i}
            className={n === i ? 'on' : undefined} onClick={() => setI(n)} />
        ))}
      </div>}
    </div>
  );
}
