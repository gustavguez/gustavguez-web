import type { Metadata } from 'next';
import AIView from '@/views/AIView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/ai/', { title: t('es').aiPage.metaTitle, description: t('es').aiPage.metaDesc });

export default function Page() {
  return <AIView loc="es" />;
}
