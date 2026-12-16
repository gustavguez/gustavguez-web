import { Feed } from 'feed';
import { SITE } from '@/lib/site';
import { getPosts } from '@/lib/content';
import { lp, t } from '@/lib/i18n';

export const dynamic = 'force-static';

export function GET() {
  const feed = new Feed({
    title: `Blog de ${SITE.name}`,
    description: t('es').description,
    id: SITE.url,
    link: SITE.url,
    language: 'es',
    copyright: `© ${new Date().getFullYear()} ${SITE.author}`,
  });
  for (const p of getPosts()) {
    const url = `${SITE.url}${lp('es', `/blog/${p.slug}/`)}`;
    feed.addItem({ title: p.title, id: url, link: url, description: p.description, date: p.date ? new Date(p.date) : new Date() });
  }
  return new Response(feed.rss2(), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
