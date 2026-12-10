import type { Metadata } from 'next';
import AIView from '@/views/AIView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/ai/', { title: t('en').aiPage.metaTitle, description: t('en').aiPage.metaDesc });

export default function Page() {
  return <AIView loc="en" />;
}
