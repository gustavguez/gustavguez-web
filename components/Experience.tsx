import { ext } from '@/lib/ext';
import { COMPANIES, COMMUNITIES } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n';
import { host } from './Footer';

export default function Experience({ loc }: { loc: Locale }) {
  const d = t(loc).xp;
  return (
    <section style={{ borderTop: '1px solid var(--line)' }}><div className="wrap">
      <div className="sec-head"><span className="eyebrow">{d.eyebrow}</span><h2>{d.h}</h2>
        <p className="lede">{d.lede}</p></div>
      <div className="xp">{COMPANIES.map((c) => (
        <div key={c.name}>
          <a className="xp-logo" href={ext(c.url)} target="_blank" rel="noopener" aria-label={c.name}>
            {c.logoMono
              ? <span className="xp-logo-mono" style={{ WebkitMaskImage: `url(${c.logo})`, maskImage: `url(${c.logo})`, width: c.logoW, height: c.logoH }} />
              : <img src={c.logo} alt="" width={c.logoW} height={c.logoH} />}
          </a>
          <span className="mono" style={{ color: 'var(--dim)' }}>{c.role[loc]}</span><h3>{c.name}</h3><p>{c.desc[loc]}</p>
          <a className="co-link" href={ext(c.url)} target="_blank" rel="noopener">{host(c.url)}</a></div>
      ))}</div>
      {COMMUNITIES.map((c) => (
        <div className="xp-community" key={c.name}>
          <a className="xp-community-logo" href={ext(c.url)} target="_blank" rel="noopener" aria-label={c.name}>
            <img src={c.logo} alt="" width={c.logoW} height={c.logoH} />
          </a>
          <div className="xp-community-txt">
            <span className="mono" style={{ color: 'var(--dim)' }}>{c.role[loc]}</span>
            <h3>{c.name}</h3>
            <p>{c.desc[loc]}</p>
          </div>
          <a className="co-link" href={ext(c.url)} target="_blank" rel="noopener">{host(c.url)}</a>
        </div>
      ))}
    </div></section>
  );
}
