// Charlas como tarjetas, con miniatura del video y diapositivas. Se usa en /angular/.
import { ext } from '@/lib/ext';
import { TALKS } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n';

export default function Talks({ loc }: { loc: Locale }) {
  const d = t(loc).about;
  return (
    <div className="talk-cards">
      {TALKS.map((x) => {
        const title = x.title[loc];
        const yt = x.video ? `https://www.youtube.com/watch?v=${x.video}` : '';
        return (
          <article className="talk-card" key={x.slides}>
            {yt
              ? <a className="talk-thumb" href={ext(yt)} target="_blank" rel="noopener" aria-label={d.watchAria(title)}>
                  <img src={x.thumb || `https://i.ytimg.com/vi/${x.video}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span className="play" aria-hidden="true">▶</span>
                </a>
              : x.thumb
                ? <a className="talk-thumb" href={ext(x.slides)} target="_blank" rel="noopener" aria-label={`${d.slides}: ${title}`}>
                    <img src={x.thumb} alt="" loading="lazy" />
                  </a>
              : <div className="talk-thumb talk-thumb-empty" aria-hidden="true"><span>&lt;/&gt;</span></div>}
            <span className="t-meta">{x.date[loc]} · <a href={ext(x.orgUrl)} target="_blank" rel="noopener">{x.org}</a></span>
            <h3>{title}</h3>
            <p>{x.desc[loc]}</p>
            <div className="talk-links">
              <a href={ext(x.slides)} target="_blank" rel="noopener">{d.slides}</a>
              {yt && <a href={ext(yt)} target="_blank" rel="noopener">{d.ytShort}</a>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
