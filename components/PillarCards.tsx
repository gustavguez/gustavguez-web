// Tarjetas grandes con imagen hacia /angular/ y /ai/. Se usan en la home y en "Sobre mí".
import Link from 'next/link';
import { lp, t, type Locale } from '@/lib/i18n';

// compact: imagen chica a la izquierda y texto al lado (para "Sobre mí").
export default function PillarCards({ loc, stacked = false, compact = false }: { loc: Locale; stacked?: boolean; compact?: boolean }) {
  const p = t(loc).pillars;
  const items = [
    { href: '/angular/', x: p.angular, img: '/img/pillars/angular.svg' },
    { href: '/ai/', x: p.ai, img: '/img/pillars/ai.svg' },
  ];
  return (
    <div className="eco" style={{ gridTemplateColumns: stacked ? '1fr' : 'repeat(2,minmax(0,1fr))' }}>
      {items.map(({ href, x, img }, i) => (
        compact
          ? <Link key={href} className="pillar-compact" href={lp(loc, href)}>
              <span className="pillar-img"><img src={img.replace('.svg', '-sq.svg')} alt="" loading="lazy" /></span>
              <span className="pc-txt"><h3>{x.t}</h3><p>{x.p}</p><span className="go">{x.go} →</span></span>
            </Link>
          : <Link key={href} className="pillar" href={lp(loc, href)}>
              <span className="pillar-img"><img src={img} alt="" loading="lazy" /></span>
              <span className="mono" style={{ color: 'var(--dim)' }}>0{i + 1}</span><h3>{x.t}</h3><p>{x.p}</p><span className="go">{x.go} →</span>
            </Link>
      ))}
    </div>
  );
}
