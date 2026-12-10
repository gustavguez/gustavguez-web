// Página /angular/: el resumen de todo lo que hago con Angular (charlas, comunidad, artículos, open source).
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Talks from '@/components/Talks';
import PostCard from '@/components/PostCard';
import { personJsonLd } from '@/lib/seo';
import { TALKS, COMMUNITIES, ANGULAR_MVD_STATS, ANGULAR_OSS, UPCOMING_TALKS, TALK_TOPICS, SPEAKING } from '@/lib/site';
import { getPosts } from '@/lib/content';
import { host } from '@/components/Footer';
import { lp, t, type Locale } from '@/lib/i18n';

const line = { borderTop: '1px solid var(--line)' };

export default function AngularView({ loc }: { loc: Locale }) {
  const d = t(loc).angularPage;
  const posts = getPosts(loc).filter((p) => /angular/i.test(p.tag));
  const mvd = COMMUNITIES[0];
  const stats = ANGULAR_MVD_STATS.filter((s) => s.value);
  const contact = SPEAKING.email ? `mailto:${SPEAKING.email}` : SPEAKING.fallback;
  return (
    <>
      <JsonLd data={personJsonLd(loc)} />
      <section style={{ paddingTop: 'clamp(40px,5vw,72px)' }}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.eyebrow}</span><h1 className="h2">{d.h}</h1><p className="lede">{d.lede}</p></div>
        <div className="facts">
          <div><b>{TALKS.length}</b><span>{d.talksN}</span></div>
          {d.facts.map((f) => <div key={f.v}><b>{f.v}</b><span>{f.l}</span></div>)}
        </div>
      </div></section>

      <section id="charlas" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.talksEyebrow}</span><h2>{d.talksH}</h2><p className="lede">{d.talksLede}</p></div>
        <div className="upcoming">
          <span className="mono" style={{ color: 'var(--dim)' }}>{d.upcomingEyebrow}</span>
          {UPCOMING_TALKS.length
            ? UPCOMING_TALKS.map((u) => <a key={u.url} href={u.url} target="_blank" rel="noopener noreferrer"><b>{u.title[loc]}</b> · {u.event} · {u.date[loc]}</a>)
            : <p>{d.upcomingNone} <a href="#organizadores">{d.speakCta} →</a></p>}
        </div>
        <Talks loc={loc} />
      </div></section>

      <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.communityEyebrow}</span><h2>{d.communityH}</h2></div>
        <div className="xp-community" style={{ marginTop: 0 }}>
          <a className="xp-community-logo" href={mvd.url} target="_blank" rel="noopener noreferrer" aria-label={mvd.name}><img src={mvd.logo} alt="" width={mvd.logoW} height={mvd.logoH} /></a>
          <div className="xp-community-txt"><span className="mono" style={{ color: 'var(--dim)' }}>{mvd.role[loc]}</span><h3>{mvd.name}</h3><p>{mvd.desc[loc]}</p></div>
          <a className="co-link" href={mvd.url} target="_blank" rel="noopener noreferrer">{host(mvd.url)}</a>
        </div>
        {stats.length > 0 && <div className="facts" style={{ marginTop: 14 }}>{stats.map((s) => <div key={s.label.en}><b>{s.value}</b><span>{s.label[loc]}</span></div>)}</div>}
      </div></section>

      <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.writingEyebrow}</span><h2>{d.writingH}</h2></div>
        {posts.length
          ? <div className="post-grid">{posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} loc={loc} />)}</div>
          : <p className="lede">{d.writingEmpty}</p>}
        <div style={{ marginTop: 22 }}><Link className="btn btn-ghost" href={lp(loc, '/blog/')}>{d.writingAll}</Link></div>
      </div></section>

      {ANGULAR_OSS.length > 0 && <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.ossEyebrow}</span><h2>{d.ossH}</h2></div>
        <div className="post-grid">{ANGULAR_OSS.map((o) => (
          <a className="proj-card" key={o.url} href={o.url} target="_blank" rel="noopener noreferrer">
            <span className="mono" style={{ color: 'var(--dim)' }}>{o.year}</span><h3>{o.name}</h3><p>{o.desc[loc]}</p><span className="go">GITHUB ↗</span>
          </a>
        ))}</div>
      </div></section>}

      <section id="organizadores" style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.speakEyebrow}</span><h2>{d.speakH}</h2><p className="lede">{d.speakLede}</p></div>
        {TALK_TOPICS.length > 0 && <div className="fit" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
          {TALK_TOPICS.map((x) => <div className="box" key={x.title.en}><h3 style={{ margin: 0 }}>{x.title[loc]}</h3><p style={{ color: 'var(--muted)', margin: 0, fontSize: 15 }}>{x.desc[loc]}</p></div>)}
        </div>}
        <div className="hero-cta" style={{ marginTop: 28 }}>
          <a className="btn btn-primary" href={contact} target={SPEAKING.email ? undefined : '_blank'} rel="noopener noreferrer">{d.speakCta}</a>
          <Link className="btn btn-ghost" href={lp(loc, '/ai/')}>{d.toAi}</Link>
        </div>
      </div></section>
    </>
  );
}
