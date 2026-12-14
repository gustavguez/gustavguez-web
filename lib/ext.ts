// Links externos: a los sitios que no son plataformas grandes les agregamos UTM
// para que en sus estadísticas se vea que la visita viene de gustavguez.com.
const SIN_UTM = ['drive.google.com', 'youtube.com', 'youtu.be', 'linkedin.com', 'x.com', 'instagram.com', 'github.com', 'meetup.com', 'certmetrics.com'];

export function ext(url: string): string {
  if (!url || !/^https?:\/\//.test(url)) return url;
  try {
    const u = new URL(url);
    if (SIN_UTM.some((h) => u.hostname === h || u.hostname.endsWith('.' + h))) return url;
    if (u.hostname.endsWith('gustavguez.com') || u.searchParams.has('utm_source')) return url;
    u.searchParams.set('utm_source', 'gustavguez.com');
    u.searchParams.set('utm_medium', 'referral');
    return u.toString();
  } catch {
    return url;
  }
}
