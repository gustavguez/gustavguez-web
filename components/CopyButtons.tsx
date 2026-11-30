'use client';
// Agrega un botón "Copiar" a cada bloque de código de los artículos.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { localeOf, t } from '@/lib/i18n';

export default function CopyButtons() {
  const path = usePathname() || '/';
  useEffect(() => {
    const d = t(localeOf(path)).copy;
    document.querySelectorAll<HTMLElement>('.prose pre').forEach((pre) => {
      if (pre.querySelector('.copy')) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'copy'; b.textContent = d.copy;
      b.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(pre.querySelector('code')?.innerText ?? ''); b.textContent = d.copied; }
        catch { b.textContent = d.fallback; }
        setTimeout(() => (b.textContent = d.copy), 1500);
      });
      pre.appendChild(b);
    });
  }, [path]);
  return null;
}
