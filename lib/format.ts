// Utilidades sin acceso a archivos: se pueden usar también en el navegador.
import { INTL, t, type Locale } from './i18n';

export const formatDate = (d: string | undefined, loc: Locale) =>
  d ? new Intl.DateTimeFormat(INTL[loc], { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z')) : t(loc).blog.draft;

export const toneClass = (t: string) => ({ ok: 'b-ok', prod: 'b-prod', soon: 'b-soon' } as Record<string, string>)[t] ?? 'b-prod';
