import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { personJsonLd } from '@/lib/seo';
import Hero from '@/components/Hero';
import PostCard from '@/components/PostCard';
import ProjectCard from '@/components/ProjectCard';
import About from '@/components/About';
import PillarCards from '@/components/PillarCards';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import { getPosts, getProjects } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

const line = { borderTop: '1px solid var(--line)' };

export default function HomeView({ loc }: { loc: Locale }) {
  const d = t(loc);
  const h = d.home;
  const posts = getPosts(loc);
  const projects = getProjects(loc);

  return (
    <>
      <JsonLd data={personJsonLd(loc)} />
      <Hero loc={loc} />

      <section id="ecosistema"><div className="wrap">
        <div className="sec-head"><span className="eyebrow">{d.pillars.eyebrow}</span><h2>{d.pillars.h}</h2><p className="lede">{d.pillars.lede}</p></div>
        <PillarCards loc={loc} />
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
      <div className="home-compact">
        <Experience loc={loc} />
        <Certifications loc={loc} variant="band" />
      </div>
    </>
  );
}
