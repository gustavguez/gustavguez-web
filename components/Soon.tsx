import Link from 'next/link';
import LockIcon from './LockIcon';
import { lp, t, type Locale } from '@/lib/i18n';

export default function Soon({ loc }: { loc: Locale }) {
  const d = t(loc).soon;
  return (
    <section style={{ paddingBlock: 'clamp(64px,10vw,120px)' }}>
      <div className="wrap" style={{ display: 'grid', gap: 22, justifyItems: 'start', maxWidth: 760 }}>
        <LockIcon /><span className="eyebrow">{d.eyebrow}</span><h1 className="h2">{d.h}</h1>
        <p className="lede">{d.lede}</p>
        <div className="hero-cta"><Link className="btn btn-primary" href={lp(loc, '/projects/')}>{d.projects}</Link><Link className="btn btn-ghost" href={lp(loc, '/')}>{d.home}</Link></div>
      </div>
    </section>
  );
}
