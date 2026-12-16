import type { Metadata } from 'next';
import PostView from '@/views/PostView';
import { getPosts, postPaths } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  const posts = getPosts('en');
  // Con `output: export` hace falta al menos una ruta: si no hay artículos se genera una vacía.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: '_' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts('en').find((p) => p.slug === slug);
  return post ? pageMeta('en', `/blog/${post.slug}/`, { title: post.title, description: post.description, type: 'article', paths: postPaths(post.id) }) : { robots: { index: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <PostView loc="en" slug={slug} />;
}
