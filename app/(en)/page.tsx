import type { Metadata } from 'next';
import HomeView from '@/views/HomeView';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('en', '/');

export default function Page() {
  return <HomeView loc="en" />;
}
