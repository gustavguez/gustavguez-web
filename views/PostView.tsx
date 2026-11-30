import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPosts, getProjects, formatDate, renderMarkdown } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export default async function PostView({ loc, slug }: { loc: Locale; slug: string }) {
  const d = t(loc).blog;
  const L = (p: string) => lp(loc, p);
  const posts = getPosts(loc);
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const next = posts[(i + 1) % posts.length];
  const project = post.project ? getProjects(loc).find((p) => p.slug === post.project) : undefined;
  const html = await renderMarkdown(post.body);

  return (
    <article className="post"><div className="wrap">
      <div className="crumbs"><Link href={L('/')}>{d.home}</Link><span>/</span><Link href={L('/blog/')}>Blog</Link><span>/</span><span style={{ color: 'var(--fg)' }}>{post.title}</span></div>
      <header className="post-head">
        <span className="pc-meta">{post.example && <span className="badge b-soon">{d.exampleLong}</span>}<span>{post.tag}</span></span>
        <h1 lang={post.lang}>{post.title}</h1>
        <p className="post-dek" lang={post.lang}>{post.description}</p>
        <div className="byline"><img src="/img/gus.jpg" alt="" /><span><b>Gustavo Rodríguez</b><span>{formatDate(post.date, loc)}{post.readingTime && ` · ${post.readingTime} ${d.reading}`}</span></span></div>
        {post.lang !== loc && d.onlySpanish && <p className="mono" style={{ color: 'var(--dim)' }}>{d.onlySpanish}</p>}
      </header>
      <div className="post-grid-2">
        <div className="prose" lang={post.lang} dangerouslySetInnerHTML={{ __html: html }} />
        <aside className="side">
          {project && <div className="box"><h4>{d.project}</h4><Link className="rel" href={L(`/projects/${project.slug}/`)}><span className="rel-thumb">◆</span><span><b>{project.name}</b><span>{project.status}</span></span></Link></div>}
          <div className="box"><h4>{d.helpful}</h4><p style={{ color: 'var(--muted)', fontSize: 15 }}>{d.helpfulP}</p><a className="btn btn-primary" href="#aviso" style={{ justifyContent: 'center' }}>{d.notify}</a></div>
        </aside>
      </div>
      {next.slug !== post.slug && (
        <Link className="next" href={L(`/blog/${next.slug}/`)} style={{ marginBlock: 'clamp(48px,6vw,80px)' }}>
          <span style={{ display: 'grid', gap: 6 }}><span className="eyebrow">{d.next}</span><h3>{next.title}</h3><span style={{ color: 'var(--muted)' }}>{next.description}</span></span>
          <span className="arrow">→</span>
        </Link>
      )}
    </div></article>
  );
}
