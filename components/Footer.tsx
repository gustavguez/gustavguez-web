import { ext } from '@/lib/ext';
import Link from 'next/link';
import Logo from './Logo';
import { SITE, SOCIAL, RECORRIDOS } from '@/lib/site';
import { getPosts } from '@/lib/content';
import { lp, t, type Locale } from '@/lib/i18n';

export const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Footer({ loc }: { loc: Locale }) {
  const d = t(loc);
  const f = d.footer;
  const L = (p: string) => lp(loc, p);
  const hasPosts = getPosts(loc).length > 0;
  return (
    <footer className="site"><div className="wrap">
      <div className="f-top">
        <div className="f-brand">
          <Link className="brand" href={L('/')}><Logo />gustavguez</Link>
          <p>{d.description}</p>
        </div>
      <div className="f-cols">
        {/* Mientras SITE.LAUNCH sea true, el footer muestra sólo lo que ya está abierto. */}
        {!SITE.LAUNCH && <div><h4>{f.paths}</h4>{RECORRIDOS.map((r) => <Link key={r.n} href={L('/paths/')}>{r.title[loc]}</Link>)}</div>}
        <div><h4>gustavguez</h4>
          <Link href={L('/about/')}>{f.about}</Link><Link href={L('/angular/')}>Angular</Link><Link href={L('/ai/')}>{d.nav.ai}</Link>{!SITE.LAUNCH && <Link href={L('/channel/')}>{f.channel}</Link>}<Link href={L('/projects/')}>{f.projects}</Link>
          {hasPosts && <Link href={L('/blog/')}>{f.blog}</Link>}<a href="#charla">{f.newsletter}</a><a href="/rss.xml">RSS</a>
        </div>
        <div><h4>{f.elsewhere}</h4>
          {SOCIAL.filter((s) => s.url).map((s) => <a key={s.label} href={ext(s.url)} target="_blank" rel="noopener">{s.label}</a>)}
        </div>
      </div>
      </div>
      <div className="f-bottom"><span>© {new Date().getFullYear()} {SITE.author} · {SITE.city}, Uruguay</span><span>{d.tagline}</span></div>
    </div></footer>
  );
}
