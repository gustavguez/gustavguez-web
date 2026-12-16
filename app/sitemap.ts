import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getPosts, getProjects, postPaths } from '@/lib/content';
import { lp } from '@/lib/i18n';

export const dynamic = 'force-static';

// Se genera solo en /sitemap.xml con todas las páginas públicas, en inglés y en español.
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  // paths: rutas distintas por idioma (artículos con slug traducido).
  const page = (path: string, priority: number, lastModified?: string, paths?: { en: string; es: string }) => ({
    url: u(lp('en', paths?.en ?? path)),
    priority,
    ...(lastModified ? { lastModified } : {}),
    alternates: { languages: { en: u(lp('en', paths?.en ?? path)), es: u(lp('es', paths?.es ?? path)) } },
  });
  return [
    page('/', 1),
    page('/angular/', 0.9),
    page('/ai/', 0.8),
    page('/projects/', 0.8),
    page('/blog/', 0.8),
    page('/about/', 0.7),
    ...getProjects().map((p) => page(`/projects/${p.slug}/`, 0.8)),
    ...getPosts().map((p) => page(`/blog/${p.slug}/`, 0.6, p.date, postPaths(p.id))),
  ];
}
