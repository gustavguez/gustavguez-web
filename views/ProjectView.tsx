import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostRow from '@/components/PostRow';
import { getPosts, getProjects, renderMarkdown, toneClass } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export default async function ProjectView({ loc, slug }: { loc: Locale; slug: string }) {
  const d = t(loc).projects;
  const L = (p: string) => lp(loc, p);
  const p = getProjects(loc).find((x) => x.slug === slug);
  if (!p) notFound();
  const posts = getPosts(loc).filter((x) => x.project === p.slug);
  const html = await renderMarkdown(p.body);
  // Botón siempre visible: usa `cta` del .md o, si no hay, el primer enlace externo.
  const first = p.links.find((l) => l.url.startsWith('http'));
  const cta = p.cta ?? (first && { label: d.open(first.label.toLowerCase()), url: first.url });

  return (
    <>
      <div className="r-hero"><div className="wrap">
        <div className="crumbs"><Link href={L('/')}>{t(loc).blog.home}</Link><span>/</span><Link href={L('/projects/')}>{t(loc).nav.projects}</Link><span>/</span><span style={{ color: 'var(--fg)' }}>{p.name}</span></div>
        <span className="eyebrow">{d.personal}</span>
        <h1 style={{ marginTop: 12 }}>{p.name}</h1>
        <p className="sub">{p.summary}</p>
        <dl className="meta">
          <div><dt>{d.status}</dt><dd><span className={`badge ${toneClass(p.statusTone)}`}>{p.status}</span></dd></div>
          <div><dt>{d.since}</dt><dd>{p.started}</dd></div>
          <div><dt>{d.stack}</dt><dd>{p.stack.join(' · ')}</dd></div>
        </dl>
      </div></div>
      <div className="wrap r-body">
        <div style={{ minWidth: 0, display: 'grid', gap: 40, alignContent: 'start' }}>
          {p.log.length > 0 && (
            <div><span className="eyebrow">{d.log}</span>
              <ol className="stops" style={{ marginTop: 22 }}>{p.log.map((l, i) => (
                <li key={i} className={`stop${l.done ? ' done' : ''}`}><span className="node"></span><div className="k">{l.when}</div><p style={{ color: 'var(--fg)' }}>{l.text}</p></li>
              ))}</ol></div>
          )}
          <div className="prose" lang={p.lang} dangerouslySetInnerHTML={{ __html: html }} />
          {posts.length > 0 && (
            <div><span className="eyebrow">{d.learned}</span>
              <div className="post-list" style={{ marginTop: 18 }}>
                {posts.map((x) => <PostRow key={x.slug} post={x} loc={loc} showTag={false} />)}
              </div>
            </div>
          )}
        </div>
        <aside className="side">
          {p.links.length > 0 && <div className="box"><h4>{d.links}</h4><ul>{p.links.map((l) => (
            <li key={l.label}>{l.url.startsWith('http')
              ? <a href={l.url} target="_blank" rel="noopener noreferrer"><b>{l.label}</b> ↗</a>
              : <><b style={{ color: 'var(--fg)' }}>{l.label}</b>&nbsp;<span style={{ color: 'var(--dim)' }}>{l.url}</span></>}</li>
          ))}</ul></div>}
          <div className="box"><h4>{d.stack}</h4><span className="chips">{p.stack.map((x) => <span key={x}>{x}</span>)}</span></div>
          <div className="box"><h4>{d.follow}</h4><p style={{ color: 'var(--muted)', fontSize: 15 }}>{d.followP}</p><a className="btn btn-primary" href="#aviso" style={{ justifyContent: 'center' }}>{t(loc).blog.notify}</a></div>
        </aside>
      </div>
      {cta && (
        <a className="project-cta" href={cta.url} target="_blank" rel="noopener noreferrer">
          <span className="project-cta-text">
            <b>{cta.label}</b>
            <small>{cta.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</small>
          </span>
          <span className="project-cta-icon" aria-hidden="true">↗</span>
        </a>
      )}
    </>
  );
}
