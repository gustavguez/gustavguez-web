import Link from 'next/link';
import Logo from './Logo';
import { SITE, COMPANIES, SOCIAL, RECORRIDOS } from '@/lib/site';
import { lp, t, type Locale } from '@/lib/i18n';

export const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Footer({ loc }: { loc: Locale }) {
  const d = t(loc);
  const f = d.footer;
  const L = (p: string) => lp(loc, p);
  return (
    <footer className="site"><div className="wrap">
      <div className="f-top">
        <div>
          <Link className="brand" href={L('/')}><Logo />gustavguez</Link>
          <p>{d.description}</p>
        </div>
        <div className="companies">
          <span className="eyebrow" style={{ color: 'var(--dim)' }}>{f.companies}</span>
          <div className="co-grid">
            {COMPANIES.map((c) => (
              <div className="co" key={c.name}>
                <span className="wm">{c.name}</span><span className="co-role">{c.role[loc]}</span>
                <a className="co-link" href={c.url} target="_blank" rel="noopener noreferrer">{host(c.url)}</a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="f-cols">
        {/* Mientras SITE.LAUNCH sea true, el footer muestra sólo lo que ya está abierto. */}
        {!SITE.LAUNCH && <div><h4>{f.paths}</h4>{RECORRIDOS.map((r) => <Link key={r.n} href={L('/paths/')}>{r.title[loc]}</Link>)}</div>}
        <div><h4>gustavguez</h4>
          <Link href={L('/about/')}>{f.about}</Link><Link href={L('/angular/')}>Angular</Link><Link href={L('/ai/')}>{d.nav.ai}</Link>{!SITE.LAUNCH && <Link href={L('/channel/')}>{f.channel}</Link>}<Link href={L('/projects/')}>{f.projects}</Link>
          <Link href={L('/blog/')}>{f.blog}</Link><a href="#aviso">{f.newsletter}</a><a href="/rss.xml">RSS</a>
        </div>
        <div><h4>{f.elsewhere}</h4>
          {SOCIAL.filter((s) => s.url).map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
      <div className="f-bottom"><span>© {new Date().getFullYear()} {SITE.author} · {SITE.city}, Uruguay</span><span>{d.tagline}</span></div>
    </div></footer>
  );
}
