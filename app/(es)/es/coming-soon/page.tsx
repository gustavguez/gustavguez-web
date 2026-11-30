// Mientras SITE.LAUNCH sea true, esta página muestra "Próximamente".
import type { Metadata } from 'next';
import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/coming-soon/', { title: t('es').soon.title, noindex: true });

export default function Page() {
  return <Soon loc="es" />;
}
