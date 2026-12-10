import Link from 'next/link';
import { lp, t, type Locale } from '@/lib/i18n';

export default function About({ loc, short = false, page = false }: { loc: Locale; short?: boolean; page?: boolean }) {
  const d = t(loc).about;
  return (
    <section id="sobre" style={short ? { borderTop: '1px solid var(--line)' } : undefined}><div className="wrap about">
      <div style={{ display: 'grid', gap: 22, alignContent: 'start' }}>
        <span className="eyebrow">{d.eyebrow}</span>
        {page ? <h1 className="h2">{d.h}</h1> : <h2>{d.h}</h2>}
        <div className="txt">
          {d.p.map((p, i) => <p key={i}>{p}</p>)}
          {!short && <p>{d.pLong}</p>}
        </div>
        {short && <div><Link className="btn btn-ghost" href={lp(loc, '/about/')}>{d.more}</Link></div>}
      </div>
      <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
        <span className="mono" style={{ color: 'var(--dim)' }}>{d.elsewhereH}</span>
        <div className="eco" style={{ gridTemplateColumns: '1fr' }}>
          <Link href={lp(loc, '/angular/')}><h3>Angular</h3><p>{d.toAngular}</p><span className="go">→</span></Link>
          <Link href={lp(loc, '/ai/')}><h3>{t(loc).nav.ai}</h3><p>{d.toAi}</p><span className="go">→</span></Link>
        </div>
      </div>
    </div></section>
  );
}
