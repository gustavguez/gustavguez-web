// Página /angular/: el resumen de todo lo que hago con Angular (charlas, comunidad, artículos, open source).
import { ext } from '@/lib/ext';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Talks from '@/components/Talks';
import PostCard from '@/components/PostCard';
import PhotoSlides from '@/components/PhotoSlides';
import { personJsonLd } from '@/lib/seo';
import { TALKS, COMMUNITIES, ANGULAR_MVD_STATS, ANGULAR_X_LISTS, ANGULAR_OSS, UPCOMING_TALKS } from '@/lib/site';
import { getPosts } from '@/lib/content';
import { host } from '@/components/Footer';
import { lp, t, type Locale } from '@/lib/i18n';

const line = { borderTop: '1px solid var(--line)' };

export default function AngularView({ loc }: { loc: Locale }) {
  const d = t(loc).angularPage;
  const posts = getPosts(loc).filter((p) => /angular/i.test(p.tag));
  const mvd = COMMUNITIES[0];
  const aiPost = getPosts(loc).find((p) => /\b(ia|ai)\b/i.test(p.tag));
  const stats = ANGULAR_MVD_STATS.filter((s) => s.value);
  return (
    <>
      <JsonLd data={personJsonLd(loc)} />
      <section style={{ paddingTop: 'clamp(40px,5vw,72px)' }}><div className="wrap">
        <div className="speaker-hero">
          <div>
            <div className="sec-head" style={{ marginBottom: 28 }}><span className="eyebrow">{d.eyebrow}</span><h1 className="h2">{d.h}</h1><p className="lede">{d.lede}</p></div>
            <div className="facts">
              <div><b>{TALKS.length}</b><span>{d.talksN}</span></div>
              {d.facts.map((f) => <div key={f.v}><b>{f.v}</b><span>{f.l}</span></div>)}
            </div>
          </div>
          <PhotoSlides seconds={3} label={d.talkPhotosLabel} prev={d.talkPhotoPrev} next={d.talkPhotoNext} slides={[
            { src: '/img/talks/gus-charla.jpg', alt: d.talkPhotoAlt },
            { src: '/img/talks/angular-18-charla.jpg', alt: d.talkPhotoAlts[0], pos: '72% 50%' },
            { src: '/img/talks/angular-mvd-agenda.jpg', alt: d.talkPhotoAlts[1], pos: '40% 50%' },
            { src: '/img/talks/standalone-charla.jpg', alt: d.talkPhotoAlts[2], pos: '45% 50%' },
          ]} />
        </div>
      </div></section>

      <section id="charlas" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.talksEyebrow}</span><h2>{d.talksH}</h2><p className="lede">{d.talksLede}</p></div>
        {UPCOMING_TALKS.length > 0 && <div className="upcoming">
          <span className="mono" style={{ color: 'var(--dim)' }}>{d.upcomingEyebrow}</span>
          {UPCOMING_TALKS.map((u) => <a key={u.url} href={ext(u.url)} target="_blank" rel="noopener"><b>{u.title[loc]}</b> · {u.event} · {u.date[loc]}</a>)}
        </div>}
        <Talks loc={loc} />
      </div></section>

      <section id="comunidad" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.communityEyebrow}</span><h2>{d.communityH}</h2><p className="lede">{d.communityLede}</p></div>
        <div className="xp-community" style={{ marginTop: 0 }}>
          <a className="xp-community-logo" href={ext(mvd.url)} target="_blank" rel="noopener" aria-label={mvd.name}><img src={mvd.logo} alt="" width={mvd.logoW} height={mvd.logoH} /></a>
          <div className="xp-community-txt"><span className="mono" style={{ color: 'var(--dim)' }}>{mvd.role[loc]}</span><h3>{mvd.name}</h3><p>{mvd.desc[loc]}</p></div>
          <a className="co-link" href={ext(mvd.url)} target="_blank" rel="noopener">{host(mvd.url)}</a>
        </div>
        {stats.length > 0 && <div className="facts" style={{ marginTop: 14 }}>{stats.map((s) => <div key={s.label.en}><b>{s.value}</b><span>{s.label[loc]}</span></div>)}</div>}
      
        <div className="hero-cta" style={{ marginTop: 28 }}><a className="btn btn-primary" href="#charla">{d.speakCta}</a></div>
      </div></section>

      {ANGULAR_X_LISTS.length > 0 && <section id="gde" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.listsEyebrow}</span><h2>{d.listsH}</h2><p className="lede">{d.listsLede}</p></div>
        {ANGULAR_X_LISTS.map((l, i) => <div className="xp-community" key={l.url} style={i === 0 ? { marginTop: 0 } : undefined}>
          <span className="xp-community-logo"><svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true"><path fill="currentColor" d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z" /></svg></span>
          <div className="xp-community-txt"><span className="mono" style={{ color: 'var(--dim)' }}>{l.by[loc]}</span><h3>{l.name}</h3><p>{l.desc[loc]}</p></div>
          <a className="co-link" href={ext(l.url)} target="_blank" rel="noopener">{d.listsGo} ↗</a>
        </div>)}
      </div></section>}

      {posts.length > 0 && <section id="articulos" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.writingEyebrow}</span><h2>{d.writingH}</h2></div>
        <div className="post-grid">{posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} loc={loc} />)}</div>
        <div style={{ marginTop: 22 }}><Link className="btn btn-ghost" href={lp(loc, '/blog/')}>{d.writingAll}</Link></div>
      </div></section>}

      {ANGULAR_OSS.length > 0 && <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.ossEyebrow}</span><h2>{d.ossH}</h2></div>
        <div className="post-grid">{ANGULAR_OSS.map((o) => (
          <a className="proj-card" key={o.url} href={ext(o.url)} target="_blank" rel="noopener">
            <span className="mono" style={{ color: 'var(--dim)' }}>{o.year}</span><h3>{o.name}</h3><p>{o.desc[loc]}</p><span className="go">GITHUB ↗</span>
          </a>
        ))}</div>
      </div></section>}

      <section style={{ ...line, paddingTop: 'clamp(56px,7vw,90px)' }}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.aiEyebrow}</span><h2>{d.aiH}</h2><p className="lede">{d.aiLede}</p></div>
        <div className="eco" style={{ gridTemplateColumns: `repeat(${aiPost ? 2 : 1},minmax(0,1fr))` }}>
          {aiPost && <Link className="pillar" href={lp(loc, `/blog/${aiPost.slug}/`)}>
            <span className="pillar-img"><img src="/img/pillars/agent.svg" alt="" loading="lazy" /></span>
            <h3>{d.aiPostH}</h3><p>{d.aiPostP}</p><span className="go">{d.aiPostGo} →</span>
          </Link>}
          <Link className="pillar" href={lp(loc, '/ai/')}>
            <span className="pillar-img"><img src="/img/pillars/ai.svg" alt="" loading="lazy" /></span>
            <h3>{d.aiBaseH}</h3><p>{d.aiBaseP}</p><span className="go">{d.aiBaseGo} →</span>
          </Link>
        </div>
        <div style={{ marginTop: 28 }}><Link className="btn btn-primary" href={lp(loc, '/ai/')}>{d.toAi}</Link></div>
      </div></section>
    </>
  );
}
