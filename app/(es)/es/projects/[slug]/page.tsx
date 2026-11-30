import type { Metadata } from 'next';
import ProjectView from '@/views/ProjectView';
import { getProjects } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getProjects('es').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjects('es').find((x) => x.slug === slug);
  return p ? pageMeta('es', `/projects/${p.slug}/`, { title: p.name, description: p.description ?? p.summary, image: p.cover, type: 'article' }) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProjectView loc="es" slug={slug} />;
}
