// 404 para cualquier URL que no exista (en inglés, el idioma principal).
import type { Metadata } from 'next';
import Shell, { shellViewport } from '@/components/Shell';
import NotFoundView from '@/views/NotFoundView';

export const metadata: Metadata = { title: '404 · gustavguez', description: 'This page doesn’t exist.', robots: { index: false } };
export const viewport = shellViewport;

export default function GlobalNotFound() {
  return <Shell loc="en"><NotFoundView loc="en" /></Shell>;
}
