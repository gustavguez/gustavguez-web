import type { Metadata } from 'next';
import HomeView from '@/views/HomeView';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('es', '/');

export default function Page() {
  return <HomeView loc="es" />;
}
