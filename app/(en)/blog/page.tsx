import type { Metadata } from 'next';
import BlogView from '@/views/BlogView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/blog/', { title: 'Blog', description: t('en').blog.metaDesc });

export default function Page() {
  return <BlogView loc="en" />;
}
