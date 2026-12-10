import type { Metadata } from 'next';
import AngularView from '@/views/AngularView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/angular/', { title: t('en').angularPage.metaTitle, type: 'profile', description: t('en').angularPage.metaDesc });

export default function Page() {
  return <AngularView loc="en" />;
}
