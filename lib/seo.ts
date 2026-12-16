import type { Metadata } from 'next';
import { SITE, SOCIAL, COMPANIES, COMMUNITIES } from '@/lib/site';
import { lp, t, OG_LOCALE, type Locale } from '@/lib/i18n';

type Opts = {
  title?: string;            // sin el sufijo "· gustavguez" (se agrega solo)
  description?: string;      // ideal: entre 70 y 160 caracteres
  image?: string;            // ruta en /public; por defecto, la foto de Gus
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;         // true = que Google no la indexe (páginas "Próximamente")
  paths?: Record<Locale, string>; // rutas distintas por idioma (artículos con slug traducido)
};

// Metadatos completos de una página: título, descripción, canonical,
// versiones en cada idioma (hreflang), Open Graph (LinkedIn, WhatsApp, Facebook) y la tarjeta de X.
// `path` es la ruta SIN prefijo de idioma (por ejemplo '/projects/').
export function pageMeta(loc: Locale, path: string, o: Opts = {}): Metadata {
  const d = t(loc);
  const description = o.description ?? d.description;
  const fullTitle = o.title ? `${o.title} · ${SITE.name}` : d.homeTitle;
  // Imagen para compartir, una por idioma (1200×630, la que muestran LinkedIn, WhatsApp y X).
  const images = [o.image ? { url: o.image, alt: o.title ?? d.ogAlt } : { url: d.ogImage, width: 1200, height: 630, alt: d.ogAlt }];
  const at = (l: Locale) => lp(l, o.paths?.[l] ?? path);
  const url = at(loc);
  return {
    ...(o.title ? { title: o.title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: { en: at('en'), es: at('es'), 'x-default': at('en') },
      types: { 'application/rss+xml': '/rss.xml' },
    },
    openGraph: { type: o.type ?? 'website', url, siteName: SITE.name, locale: OG_LOCALE[loc], alternateLocale: OG_LOCALE[loc === 'en' ? 'es' : 'en'], title: fullTitle, description, images },
    twitter: { card: 'summary_large_image', site: '@gustavguez', creator: '@gustavguez', title: fullTitle, description, images: images.map((i) => i.url) },
    ...(o.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

// Datos estructurados (schema.org) para que Google entienda quién es Gus.
export function personJsonLd(loc: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.author,
    alternateName: SITE.name,
    url: SITE.url + lp(loc, '/'),
    image: `${SITE.url}/img/gus.jpg`,
    jobTitle: t(loc).role,
    address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: 'UY' },
    sameAs: SOCIAL.filter((s) => s.url).map((s) => s.url),
    worksFor: COMPANIES.map((c) => ({ '@type': 'Organization', name: c.name, url: c.url })),
    memberOf: COMMUNITIES.map((c) => ({ '@type': 'Organization', name: c.name, url: c.url })),
    knowsAbout: ['Angular', 'TypeScript', 'Web development', 'Artificial intelligence', 'AI agents', 'Model Context Protocol'],
  };
}
