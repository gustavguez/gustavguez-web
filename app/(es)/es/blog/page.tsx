import type { Metadata } from 'next';
import BlogView from '@/views/BlogView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/blog/', { title: 'Blog', description: t('es').blog.metaDesc });

export default function Page() {
  return <BlogView loc="es" />;
}
