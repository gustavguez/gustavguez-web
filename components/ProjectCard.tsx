import Link from 'next/link';
import { toneClass } from '@/lib/format';
import type { Project } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export default function ProjectCard({ project: p, loc }: { project: Project; loc: Locale }) {
  return (
    <Link className="proj-card" href={lp(loc, `/projects/${p.slug}/`)}>
      <span className="pc-meta">
        <span className={`badge ${toneClass(p.statusTone)}`}>{p.status}</span>
      </span>
      <h3>{p.name}</h3><p>{p.summary}</p>
      <span className="chips">{p.stack.map((x) => <span key={x}>{x}</span>)}</span>
      <span className="go">{t(loc).projects.see}</span>
    </Link>
  );
}
