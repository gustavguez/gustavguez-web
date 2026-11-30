import type { Metadata } from 'next';
import AboutView from '@/views/AboutView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/about/', { title: t('es').about.metaTitle, type: 'profile', description: t('es').about.metaDesc });

export default function Page() {
  return <AboutView loc="es" />;
}
