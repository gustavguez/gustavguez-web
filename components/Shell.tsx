// El <html> completo de la web, igual en los dos idiomas. Lo usan app/(en)/layout.tsx y app/(es)/layout.tsx.
import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SpeakForm from '@/components/SpeakForm';
import CopyButtons from '@/components/CopyButtons';
import { SITE } from '@/lib/site';
import { getPosts, postSwitchMap } from '@/lib/content';
import { t, OG_LOCALE, type Locale } from '@/lib/i18n';

export const shellMetadata = (loc: Locale): Metadata => ({
  metadataBase: new URL(SITE.url),
  title: { default: t(loc).homeTitle, template: `%s · ${SITE.name}` },
  description: t(loc).description,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: { type: 'website', siteName: SITE.name, locale: OG_LOCALE[loc], images: [{ url: t(loc).ogImage, width: 1200, height: 630, alt: t(loc).ogAlt }] },
  twitter: { card: 'summary_large_image', site: '@gustavguez', creator: '@gustavguez' },
});

// Snippet oficial de Google Tag Manager. El ID se valida para que nada raro termine dentro del <script>.
const gtmSnippet = (id: string) => {
  if (!/^GTM-[A-Z0-9]+$/.test(id)) throw new Error(`SITE.gtmId no parece un ID de Tag Manager: "${id}"`);
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
};

export const shellViewport: Viewport = { themeColor: '#0A1222', colorScheme: 'dark light' };

export default function Shell({ loc, children }: { loc: Locale; children: React.ReactNode }) {
  return (
    <html lang={loc}>
      <head>
        {SITE.gtmId && (
          // Google Tag Manager: el snippet oficial (inicia el dataLayer con el evento gtm.js y carga el contenedor).
          <script dangerouslySetInnerHTML={{ __html: gtmSnippet(SITE.gtmId) }} />
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@400;600&family=Caveat:wght@600;700&display=swap" />
      </head>
      <body>
        {SITE.gtmId && (
          // Google Tag Manager para quien navega sin JavaScript.
          <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${SITE.gtmId}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        )}
        <Header loc={loc} hasPosts={getPosts(loc).length > 0} switchMap={postSwitchMap()} />
        <main>{children}</main>
        <SpeakForm loc={loc} />
        <Footer loc={loc} />
        <CopyButtons />
      </body>
    </html>
  );
}
