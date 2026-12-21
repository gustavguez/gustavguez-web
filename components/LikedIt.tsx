import { ext } from '@/lib/ext';
import { SOCIAL } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n';
import Claps from './Claps';

// Iconos de las redes (24×24, trazo de color de texto).
const ICONS: Record<string, React.ReactNode> = {
  GitHub: <path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />,
  LinkedIn: <path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />,
  'X (Twitter)': <path fill="currentColor" d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z" />,
  Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.3" /><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" /></g>,
  YouTube: <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />,
};

// Cierre de artículos y proyectos: "¿Te gustó?", aplausos y redes.
export default function LikedIt({ loc, id, kind }: { loc: Locale; id: string; kind: 'blog' | 'projects' }) {
  const d = t(loc).liked;
  return (
    <section className="liked" aria-labelledby={`liked-${id}`}>
      <div className="liked-text">
        <h2 id={`liked-${id}`}>{kind === 'blog' ? d.hPost : d.hProject}</h2>
        <p>{d.p}</p>
      </div>
      <Claps key={`${kind}/${id}`} id={`${kind}/${id}`} loc={loc} labels={{ clap: d.clap, one: d.one, many: d.many, thanks: d.thanks }} />
      <div className="liked-social">
        <span className="eyebrow">{d.follow}</span>
        <ul>
          {SOCIAL.filter((s) => s.url).map((s) => (
            <li key={s.label}>
              <a href={ext(s.url)} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{ICONS[s.label]}</svg>
                <span>{s.label.replace(' (Twitter)', '')}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
