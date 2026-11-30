// Layout raíz de la web en español (/es/).
import Shell, { shellMetadata, shellViewport } from '@/components/Shell';

export const metadata = shellMetadata('es');
export const viewport = shellViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell loc="es">{children}</Shell>;
}
