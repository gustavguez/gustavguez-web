import type { Metadata } from 'next';
import ProjectsView from '@/views/ProjectsView';
import { pageMeta } from '@/lib/seo';
import { t } from '@/lib/i18n';

export const metadata: Metadata = pageMeta('en', '/projects/', { title: t('en').nav.projects, description: t('en').projects.metaDesc });

export default function Page() {
  return <ProjectsView loc="en" />;
}
