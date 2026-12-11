'use client';
// Formulario "Invitame a dar una charla". Reemplaza al newsletter al pie de cada página.
// Netlify Forms: el formulario se registra con public/__forms.html y acá se envía por fetch.
import { useState, type FormEvent } from 'react';
import { t, type Locale } from '@/lib/i18n';

type Status = 'idle' | 'sending' | 'ok' | 'error';

export default function SpeakForm({ loc }: { loc: Locale }) {
  const d = t(loc).speak;
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    try {
      const data = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>);
      const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() });
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="cta" id="charla"><div className="wrap">
      <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
        <span className="eyebrow">{d.eyebrow}</span>
        <h2>{d.h}</h2>
        <p className="lede">{d.lede}</p>
      </div>
      <div>
        {status === 'ok' ? (
          <p className="lede" role="status">{d.ok}</p>
        ) : (
          <form className="speak" name="charla" method="post" onSubmit={onSubmit}>
            <input type="hidden" name="form-name" value="charla" />
            <p hidden><label>{d.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <label><span>{d.name}</span><input name="name" required autoComplete="name" disabled={status === 'sending'} /></label>
            <label><span>{d.email}</span><input name="email" type="email" required autoComplete="email" disabled={status === 'sending'} /></label>
            <label className="full"><span>{d.event}</span><input name="event" required placeholder={d.eventPh} disabled={status === 'sending'} /></label>
            <label className="full"><span>{d.message}</span><textarea name="message" rows={4} placeholder={d.messagePh} disabled={status === 'sending'} /></label>
            <button className="btn btn-primary full" type="submit" disabled={status === 'sending'}>{status === 'sending' ? d.sending : d.submit}</button>
          </form>
        )}
        {status === 'error' && <p role="alert" style={{ marginTop: 10, color: 'var(--muted)' }}>{d.error}</p>}
      </div>
    </div></section>
  );
}
