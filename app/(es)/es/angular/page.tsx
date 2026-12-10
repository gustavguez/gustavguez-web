import type { Metadata } from 'next';
import AngularView from '@/views/AngularView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/angular/', { title: t('es').angularPage.metaTitle, type: 'profile', description: t('es').angularPage.metaDesc });

export default function Page() {
  return <AngularView loc="es" />;
}
