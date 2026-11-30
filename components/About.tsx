import Link from 'next/link';
import { TALKS } from '@/lib/site';
import { lp, t, type Locale } from '@/lib/i18n';

export default function About({ loc, short = false, page = false }: { loc: Locale; short?: boolean; page?: boolean }) {
  const d = t(loc).about;
  return (
    <section id="sobre" style={short ? { borderTop: '1px solid var(--line)' } : undefined}><div className="wrap about">
      <div style={{ display: 'grid', gap: 22, alignContent: 'start' }}>
        <span className="eyebrow">{d.eyebrow}</span>
        {page ? <h1 className="h2">{d.h}</h1> : <h2>{d.h}</h2>}
        <div className="txt">
          {d.p.map((p, i) => <p key={i}>{p}</p>)}
          {!short && <p>{d.pLong}</p>}
        </div>
        {short && <div><Link className="btn btn-ghost" href={lp(loc, '/about/')}>{d.more}</Link></div>}
      </div>
      <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
        <span className="mono" style={{ color: 'var(--dim)' }}>{d.talks}</span>
        <div className="talks">
          {TALKS.map((x) => {
            const title = x.title[loc];
            return (
              <details className="talk" key={x.slides}>
                <summary><span className="t-title">{title}</span><span className="t-when">{x.when[loc]}</span></summary>
                <div className="talk-body">
                  {x.video && <a className="talk-yt" href={`https://www.youtube.com/watch?v=${x.video}`} target="_blank" rel="noopener noreferrer">{d.yt}</a>}
                  {x.video && (
                    <a className="talk-thumb" href={`https://www.youtube.com/watch?v=${x.video}`} target="_blank" rel="noopener noreferrer" aria-label={d.watchAria(title)}>
                      <img src={x.thumb || `https://i.ytimg.com/vi/${x.video}/hqdefault.jpg`} alt="" loading="lazy" />
                      <span className="play" aria-hidden="true">▶</span>
                    </a>
                  )}
                  <span className="t-meta">{x.date[loc]} · <a href={x.orgUrl} target="_blank" rel="noopener noreferrer">{x.org}</a></span>
                  <p>{x.desc[loc]}</p>
                  <div className="talk-links">
                    <a href={x.slides} target="_blank" rel="noopener noreferrer">{d.slides}</a>
                    {x.video && <a href={`https://www.youtube.com/watch?v=${x.video}`} target="_blank" rel="noopener noreferrer">{d.ytShort}</a>}
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div></section>
  );
}
