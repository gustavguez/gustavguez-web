import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/content';
import { t, type Locale } from '@/lib/i18n';

export default function ProjectsView({ loc }: { loc: Locale }) {
  const d = t(loc).projects;
  return (
    <section style={{ paddingTop: 'clamp(40px,5vw,72px)' }}><div className="wrap">
      <div className="sec-head"><span className="eyebrow">{d.eyebrow}</span><h1 className="h2">{d.h}</h1>
        <p className="lede">{d.lede}</p></div>
      <div className="post-grid">{getProjects(loc).map((p) => <ProjectCard key={p.slug} project={p} loc={loc} />)}</div>
    </div></section>
  );
}
