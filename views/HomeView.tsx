import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { personJsonLd } from '@/lib/seo';
import Hero from '@/components/Hero';
import RoutesMap from '@/components/RoutesMap';
import PostCard from '@/components/PostCard';
import ProjectCard from '@/components/ProjectCard';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import Lock from '@/components/Lock';
import { NOW } from '@/lib/site';
import { getPosts, getProjects, toneClass } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

const line = { borderTop: '1px solid var(--line)' };

export default function HomeView({ loc }: { loc: Locale }) {
  const d = t(loc);
  const h = d.home;
  const posts = getPosts(loc);
  const projects = getProjects(loc);
  const ECO = [
    { ...h.eco[0], href: lp(loc, '/paths/'), lock: true },
    { ...h.eco[1], href: lp(loc, '/channel/'), lock: true },
    { ...h.eco[2], href: '#aviso', lock: false },
    { ...h.eco[3], href: lp(loc, '/about/'), lock: false },
  ];

  return (
    <>
      <JsonLd data={personJsonLd(loc)} />
      <Hero loc={loc} />

      <section id="ecosistema"><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{h.ecoEyebrow}</span><h2>{h.ecoH}</h2><p className="lede">{h.ecoLede}</p></div>
        <div className="eco">{ECO.map((x, i) => {
          const inner = <><span className="mono" style={{ color: 'var(--dim)' }}>0{i + 1}</span><h3>{x.t}</h3><p>{x.p}</p><span className="go">{x.lock ? h.soon : `${x.go} →`}</span></>;
          return x.lock ? <Lock key={x.t} href={x.href} title={d.soon.title}>{inner}</Lock> : <a key={x.t} href={x.href}>{inner}</a>;
        })}</div>
      </div></section>

      <RoutesMap loc={loc} />

      <section style={line}><div className="wrap principles">
        <div style={{ display: 'grid', gap: 18 }}><span className="eyebrow">{h.principlesEyebrow}</span><p className="quote">{h.quote}</p></div>
        <dl className="plist">
          {h.principles.map((p) => <div key={p.dt}><dt>{p.dt}</dt><dd>{p.dd}</dd></div>)}
        </dl>
      </div></section>

      <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{h.forEyebrow}</span><h2>{h.forH}</h2></div>
        <div className="fit">
          <div className="box"><h4>{h.forYes}</h4><ul>{h.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="box no"><h4>{h.forNo}</h4><ul>{h.no.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div></section>

      <section style={{ ...line, paddingTop: 'clamp(56px,7vw,90px)' }}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{h.nowEyebrow}</span><h2>{h.nowH}</h2></div>
        <div className="build">{NOW.map((n) => (
          <div className="build-row" key={n.title.es}><span className={`badge ${toneClass(n.tone)}`}>{n.label[loc]}</span><h3>{n.title[loc]}</h3><p>{n.text[loc]}</p></div>
        ))}</div>
      </div></section>

      <section style={line}><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{h.projEyebrow}</span><h2>{h.projH}</h2>
          <p className="lede">{h.projLede}</p></div>
        <div className="post-grid">{projects.map((p) => <ProjectCard key={p.slug} project={p} loc={loc} />)}</div>
      </div></section>

      {posts.length > 0 && (
        <section style={line}><div className="wrap">
          <div className="sec-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 20, flexWrap: 'wrap', maxWidth: 'none' }}>
            <div style={{ display: 'grid', gap: 14 }}><span className="eyebrow">{h.blogEyebrow}</span><h2>{h.blogH}</h2></div>
            <Link className="btn btn-ghost" href={lp(loc, '/blog/')}>{h.blogAll}</Link></div>
          <div className="post-grid">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} loc={loc} />)}</div>
        </div></section>
      )}

      <About loc={loc} short />
      <Experience loc={loc} />
      <Certifications loc={loc} variant="band" />
    </>
  );
}
