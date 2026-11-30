import type { Metadata } from 'next';
import ProjectsView from '@/views/ProjectsView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('es', '/projects/', { title: t('es').nav.projects, description: t('es').projects.metaDesc });

export default function Page() {
  return <ProjectsView loc="es" />;
}
