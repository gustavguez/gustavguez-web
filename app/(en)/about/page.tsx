import type { Metadata } from 'next';
import AboutView from '@/views/AboutView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/about/', { title: t('en').about.metaTitle, type: 'profile', description: t('en').about.metaDesc });

export default function Page() {
  return <AboutView loc="en" />;
}
