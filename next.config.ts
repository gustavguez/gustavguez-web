import type { NextConfig } from 'next';

// Sitio 100 % estático: `npm run build` genera la carpeta `out/`,
// que se puede subir a cualquier hosting (Cloudflare Pages, Netlify, Vercel...).
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // 404 único para las dos versiones (inglés en / y español en /es/).
  experimental: { globalNotFound: true },
};

export default nextConfig;
