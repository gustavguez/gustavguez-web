// Adelanto de los recorridos. Con SITE.LAUNCH = true se ven todos bloqueados.
import { RECORRIDOS } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n';
import LockIcon from './LockIcon';

export default function RoutesMap({ loc }: { loc: Locale }) {
  const d = t(loc).routes;
  const Cap = () => <span className="lockcap"><LockIcon /><span>{d.soon}</span></span>;
  return (
    <section id="mapa"><div className="wrap">
      <div className="sec-head">
        <span className="eyebrow">{d.eyebrow}</span>
        <h2>{d.h}</h2>
        <p className="lede">{d.lede}</p>
      </div>
      <div className="map">
        <div className="rail">
          {RECORRIDOS.map((r) => (
            <div className="station locked" key={r.n} aria-label={`${r.title[loc]}: ${d.soon.toLowerCase()}`}><span className="node"></span>
              <span className="card veil"><span className="sil">
                <span className="lvl"><span className="mono" style={{ color: 'var(--dim)' }}>{r.level[loc]}</span><span className="badge b-lock">{d.soon}</span></span>
                <h3>{r.title[loc]}</h3><p>{r.short[loc]}</p>
                <span className="mono" style={{ color: 'var(--dim)', fontSize: 11 }}>{d.req}: {r.req[loc]}</span>
                <span className="go">{d.go} →</span>
              </span><Cap /></span>
            </div>
          ))}
        </div>
        <div className="veil branch-box">
          <div className="branch sil"><span className="node"></span>
            <span style={{ display: 'grid', gap: 4 }}>
              <span className="mono" style={{ color: 'var(--dim)' }}>{d.branch} <span className="badge b-lock">{d.soon}</span></span>
              <h3>{d.branchH}</h3><p>{d.branchP}</p>
            </span>
            <span className="go mono" style={{ color: 'var(--accent)' }}>{d.branchGo} →</span>
          </div>
          <Cap />
        </div>
      </div>
    </div></section>
  );
}
