import { ext } from '@/lib/ext';
import { CERTS } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n';

// variant "band": franja destacada. variant "grid": tarjetas.
export default function Certifications({ loc, variant = 'band' }: { loc: Locale; variant?: 'band' | 'grid' }) {
  const d = t(loc).certs;
  if (!CERTS.length) return null;
  if (variant === 'band') {
    return (
      <section className="certs-band"><div className="wrap certs-band-in">
        <div className="certs-band-txt">
          <span className="eyebrow">{d.eyebrow}</span>
          <h2>{d.h}</h2>
          <p className="lede">{d.lede}</p>
        </div>
        <div className="certs-badges">
          {CERTS.map((c) => c.locked ? (
            <div key={c.badge + c.issuer} className="cert-badge is-locked" title={d.soonTitle(c.name[loc])}>
              <img src={c.badge} alt={d.lockedAlt(c.name[loc])} width={132} height={132} />
              <span><b>{c.issuer}</b>{c.year[loc]}</span>
            </div>
          ) : (
            <a key={c.badge} className="cert-badge" href={ext(c.url)} target="_blank" rel="noopener" title={c.name[loc]}>
              <img src={c.badge} alt={c.name[loc]} width={132} height={132} />
              <span>{c.year[loc]}</span>
            </a>
          ))}
        </div>
      </div></section>
    );
  }
  return (
    <section style={{ borderTop: '1px solid var(--line)' }}><div className="wrap">
      <div className="sec-head"><span className="eyebrow">{d.eyebrow}</span><h2>{d.gridH}</h2>
        <p className="lede">{d.gridLede}</p></div>
      <div className="certs-grid">{CERTS.map((c) => (
        <a key={c.badge} className="cert-card" href={ext(c.url)} target="_blank" rel="noopener">
          <img src={c.badge} alt="" width={88} height={88} />
          <div><span className="mono" style={{ color: 'var(--dim)', display: 'block' }}>{c.level} · {c.year[loc]}</span><h3>{c.name[loc]}</h3><span className="co-link">{d.verify}</span></div>
        </a>
      ))}</div>
    </div></section>
  );
}
