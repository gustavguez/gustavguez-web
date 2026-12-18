// Página /ai/: recorridos, canal y artículos de IA.
import Link from 'next/link';
import RoutesMap from '@/components/RoutesMap';
import Lock from '@/components/Lock';
import { SITE, TALKS, ANGULAR_MVD_STATS } from '@/lib/site';
import PostCard from '@/components/PostCard';
import { getPosts } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

const line = { borderTop: '1px solid var(--line)' };

export default function AIView({ loc }: { loc: Locale }) {
  const all = t(loc);
  const d = all.aiPage;
  const h = all.home;
  // Artículos del blog con la etiqueta IA (también aparecen en /blog/).
  const posts = getPosts(loc).filter((p) => /\b(ia|ai)\b/i.test(p.tag));
  const ngPosts = getPosts(loc).filter((p) => /angular/i.test(p.tag));
  const ECO = [
    { ...h.eco[0], href: lp(loc, '/paths/'), lock: true },
    { ...h.eco[1], href: lp(loc, '/channel/'), lock: true },
  ];
  return (
    <>
      <section style={{ paddingTop: 'clamp(40px,5vw,72px)' }}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.eyebrow}</span><h1 className="h2">{d.h}</h1><p className="lede">{d.lede}</p></div>
        {!SITE.LAUNCH && <div className="eco" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>{ECO.map((x, i) => {
          const inner = <><span className="mono" style={{ color: 'var(--dim)' }}>0{i + 1}</span><h3>{x.t}</h3><p>{x.p}</p><span className="go">{`${x.go} →`}</span></>;
          return <Lock key={x.t} href={x.href} title={all.soon.title}>{inner}</Lock>;
        })}</div>}
      </div></section>

      {!SITE.LAUNCH && <RoutesMap loc={loc} />}

      {posts.length > 0 && <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.writingEyebrow}</span><h2>{d.writingH}</h2></div>
        <div className="post-grid">{posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} loc={loc} />)}</div>
        <div style={{ marginTop: 22 }}><Link className="btn btn-ghost" href={lp(loc, '/blog/')}>{d.writingAll}</Link></div>
      </div></section>}


      <section style={SITE.LAUNCH ? undefined : line}><div className="wrap principles">
        <div style={{ display: 'grid', gap: 18 }}><span className="eyebrow">{h.principlesEyebrow}</span><p className="quote">{h.quote}</p></div>
        <dl className="plist">{h.principles.map((p) => <div key={p.dt}><dt>{p.dt}</dt><dd>{p.dd}</dd></div>)}</dl>
      </div></section>

      <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{h.forEyebrow}</span><h2>{h.forH}</h2></div>
        <div className="fit">
          <div className="box"><h4>{h.forYes}</h4><ul>{h.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="box no"><h4>{h.forNo}</h4><ul>{h.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div></section>

      <section style={{ ...line, paddingTop: 'clamp(56px,7vw,90px)' }}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.angularEyebrow}</span><h2>{d.angularH}</h2><p className="lede">{d.angularLede}</p></div>
        <div className="eco" style={{ gridTemplateColumns: `repeat(${ngPosts.length ? 3 : 2},minmax(0,1fr))` }}>
          <Link className="pillar" href={lp(loc, '/angular/#charlas')}>
            <span className="pillar-img"><img src="/img/talks/standalone-charla.jpg" alt="" loading="lazy" style={{ objectPosition: '45% 50%' }} /></span>
            <h3>{d.angularTalks(TALKS.length)}</h3><p>{d.angularTalksP}</p><span className="go">{d.angularTalksGo} →</span>
          </Link>
          <Link className="pillar" href={lp(loc, '/angular/#comunidad')}>
            <span className="pillar-img"><img src="/img/talks/angular-mvd-agenda.jpg" alt="" loading="lazy" style={{ objectPosition: '40% 50%' }} /></span>
            <h3>Angular MVD</h3><p>{d.angularMvdP(ANGULAR_MVD_STATS[0].value, ANGULAR_MVD_STATS[1].value)}</p><span className="go">{d.angularMvdGo} →</span>
          </Link>
          {ngPosts.length > 0 && <Link className="pillar" href={lp(loc, '/angular/#articulos')}>
            <span className="pillar-img"><img src="/img/talks/angular-18-charla.jpg" alt="" loading="lazy" style={{ objectPosition: '72% 50%' }} /></span>
            <h3>{d.angularPostsH}</h3><p>{d.angularPostsP}</p><span className="go">{d.angularPostsGo} →</span>
          </Link>}
        </div>
        <div style={{ marginTop: 28 }}><Link className="btn btn-primary" href={lp(loc, '/angular/')}>{d.toAngular}</Link></div>
      </div></section>
    </>
  );
}
