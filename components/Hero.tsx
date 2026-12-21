// Hero de la home: titular, foto y los dibujos animados alrededor (nunca sobre la cara).
import Link from 'next/link';
import PortraitTilt from '@/components/PortraitTilt';
import { SITE } from '@/lib/site';
import { lp, t, type Locale } from '@/lib/i18n';

const len = (n: number) => ({ '--len': n } as React.CSSProperties);

export default function Hero({ loc }: { loc: Locale }) {
  const d = t(loc);
  const h = d.hero;
  const L = (p: string) => lp(loc, p);
  return (
    <>
      <section className="hero"><div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{SITE.author} / {h.eyebrow} / {SITE.country}</span>
          <h1><span>{h.h1[0]}</span><span>{h.h1[1]}</span><span className="c">{h.h1[2]}<span className="dot">.</span></span></h1>
          <p className="intro">{h.intro}</p>
          <div className="hero-cta">
            {SITE.LAUNCH
              ? <><Link className="btn btn-primary" href={L('/angular/')}>{h.ctaAngular}</Link><Link className="btn btn-ghost" href={L('/ai/')}>{h.ctaAi}</Link></>
              : <Link className="btn btn-primary" href={L('/paths/')}>{h.ctaPath}</Link>}
            <Link className="btn btn-ghost" href={L('/about/')}>{h.ctaWho}</Link>
          </div>
        </div>
        <div className="portrait">
          <img src="/img/gus.jpg" alt={h.photoAlt} width={640} height={960} fetchPriority="high" />
          <div className="doodles" aria-hidden="true">
            <span className="hand hola">{h.hola}</span>
            <svg className="d1" style={{ top: '13%', left: '13%', width: '22%', height: '16%' }} viewBox="0 0 100 80"><path style={len(160)} d="M6 6 C 20 40, 50 62, 88 58 M74 46 L90 58 L74 70" /></svg>
            <span className="rec"><i></i>{h.rec}</span>
            <span className="term-mini"><span className="tl t1">{h.term}</span><span className="tl t2">{h.building}<b>_</b></span></span>
            <span className="hand dcode">&lt;/&gt;</span>
            <span className="hand note">{h.note[0]}<br />{h.note[1]}</span>
            <svg className="d3" style={{ bottom: '15%', right: '7%', width: '42%', height: '7%' }} viewBox="0 0 180 30"><path style={len(220)} d="M4 18 C 40 6, 80 28, 120 14 S 170 10, 176 16" /></svg>
          </div>
          <PortraitTilt />
          <span className="tag">Gus<b><span className="circ">{SITE.years}<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M58 6 C30 2 6 12 5 30 C4 48 30 57 55 55 C80 53 96 42 95 27 C94 12 74 4 48 8" /></svg></span> {h.tag}</b></span>
        </div>
      </div></section>
      <div className="ticker" aria-hidden="true"><div>
        {[...h.ticker, ...h.ticker].map((x, i) => <span key={i}>{x}</span>)}
      </div></div>
    </>
  );
}
