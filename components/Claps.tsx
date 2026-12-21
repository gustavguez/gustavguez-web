'use client';
import { useEffect, useRef, useState } from 'react';

// Botón de aplausos. Cada lector puede aplaudir hasta MAX veces por página (se recuerda en localStorage).
// Los clics se juntan y se mandan de una vez a /api/clap (funciones de Netlify en netlify/functions/).
// El servidor acepta 5 envíos por minuto por IP: si responde 429, se reintenta más tarde.
const MAX = 10;
const READ = '/api/claps';
const WRITE = '/api/clap';
const SEND_AFTER_MS = 1500;    // espera a que el lector termine de aplaudir antes de mandar
const RETRY_AFTER_MS = 20000;  // si el servidor dice 429 (demasiados envíos), reintenta después

// localStorage puede fallar (navegación privada en algunos navegadores, cookies bloqueadas): ahí se sigue sin recordar.
const storage = {
  get: (k: string) => { try { return Number(localStorage.getItem(k)) || 0; } catch { return 0; } },
  set: (k: string, v: number) => { try { localStorage.setItem(k, String(v)); } catch { /* sin memoria local */ } },
};

export default function Claps({ id, loc, labels }: { id: string; loc: string; labels: { clap: string; one: string; many: string; thanks: string } }) {
  const lsKey = `claps:${id}`;
  const [total, setTotal] = useState<number | null>(null);
  const [mine, setMine] = useState(0);
  const [pop, setPop] = useState(0);
  const pending = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setMine(storage.get(lsKey));
    fetch(`${READ}?key=${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && typeof d.count === 'number' && setTotal(d.count))
      .catch(() => {});
  }, [id, lsKey]);

  const flush = () => {
    const n = pending.current;
    if (!n) return;
    pending.current = 0;
    fetch(WRITE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: id, n }), keepalive: true })
      .then((r) => {
        if (r.status === 429) { pending.current += n; timer.current = setTimeout(flush, RETRY_AFTER_MS); return null; }
        return r.ok ? r.json() : null;
      })
      .then((d) => d && typeof d.count === 'number' && setTotal(d.count))
      .catch(() => {});
  };

  useEffect(() => () => { clearTimeout(timer.current); flush(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const clap = () => {
    if (mine >= MAX) return;
    const m = mine + 1;
    setMine(m);
    storage.set(lsKey, m);
    setTotal((t) => (t ?? 0) + 1);
    setPop((p) => p + 1);
    pending.current += 1;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, SEND_AFTER_MS);
  };

  const done = mine >= MAX;
  return (
    <div className="claps">
      <button type="button" className={`clap-btn${mine ? ' on' : ''}`} onClick={clap} disabled={done} aria-label={labels.clap}>
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.6 6.6 7.4 4.4a1.4 1.4 0 0 0-2 2l3.8 3.8M7 9 5.5 7.5a1.4 1.4 0 0 0-2 2l5.6 5.6c2.6 2.6 6.3 2.4 8.4.3 1.9-1.9 2.1-4.7.6-6.9l-2.2-3.4a1.4 1.4 0 0 0-2.4 1.4l1 1.8-5.4-5.4a1.4 1.4 0 0 0-2 2l3.3 3.3M9.6 6.6l3.3 3.3" />
          <path d="M14.5 2.5l.6-1.5M17.6 3.6l1.2-1.1M19 6.4l1.6-.2" />
        </svg>
        {mine > 0 && <span key={pop} className="clap-pop">+{mine}</span>}
      </button>
      <span className="clap-count" aria-live="polite">
        {total !== null && <b>{total.toLocaleString(loc)} {total === 1 ? labels.one : labels.many}</b>}
        {mine > 0 && <small>{labels.thanks}</small>}
      </span>
    </div>
  );
}
