'use client';
// Carrusel de fotos para la hero de /angular/: pasa solo cada `seconds` segundos (el contador
// se reinicia al cambiar de foto a mano). Flechas al pasar el mouse y puntos abajo para elegir.
import { useEffect, useState } from 'react';

export type Slide = { src: string; alt: string; pos?: string };

export default function PhotoSlides({ slides, label, prev, next, seconds = 5 }: {
  slides: Slide[]; label: string; prev: string; next: string; seconds?: number;
}) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setTimeout(() => setI((n) => (n + 1) % slides.length), seconds * 1000);
    return () => clearTimeout(id);
  }, [i, seconds, slides.length]);

  return (
    <div className="speaker-photo slides" role="region" aria-roledescription="carousel" aria-label={label}>
      {slides.map((s, n) => (
        <img key={s.src} src={s.src} alt={s.alt} aria-hidden={n !== i} className={n === i ? 'on' : undefined}
          style={s.pos ? { objectPosition: s.pos } : undefined} loading={n === 0 ? 'eager' : 'lazy'} />
      ))}
      {slides.length > 1 && <>
        <button type="button" className="slides-arrow prev" aria-label={prev} onClick={() => go(-1)}>‹</button>
        <button type="button" className="slides-arrow next" aria-label={next} onClick={() => go(1)}>›</button>
        <div className="slides-dots">
          {slides.map((s, n) => (
            <button key={s.src} type="button" aria-label={`${n + 1} / ${slides.length}`} aria-current={n === i}
              className={n === i ? 'on' : undefined} onClick={() => setI(n)} />
          ))}
        </div>
      </>}
    </div>
  );
}
