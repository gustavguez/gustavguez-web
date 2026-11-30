// Mientras SITE.LAUNCH sea true, esta página muestra "Próximamente".
import type { Metadata } from 'next';
import Soon from '@/components/Soon';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/coming-soon/', { title: t('en').soon.title, noindex: true });

export default function Page() {
  return <Soon loc="en" />;
}
