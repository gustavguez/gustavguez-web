'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { SITE } from '@/lib/site';
import { ext } from '@/lib/ext';
import { lp, stripLocale, t, LOCALES, type Locale } from '@/lib/i18n';

// switchMap: artículos cuyo slug cambia según el idioma (ruta sin prefijo → ruta en cada idioma).
export default function Header({ loc, hasPosts = true, switchMap = {} }: { loc: Locale; hasPosts?: boolean; switchMap?: Record<string, Partial<Record<Locale, string>>> }) {
  const full = usePathname() || '/';
  const path = stripLocale(full); // ruta sin /es
  const d = t(loc);
  const [open, setOpen] = useState(false);
  const items = [
    { href: '/', label: d.nav.home },
    { href: '/angular/', label: d.nav.angular },
    { href: '/ai/', label: d.nav.ai },
    { href: '/paths/', label: d.nav.paths, prelaunch: true },
    { href: SITE.youtube, label: d.nav.channel, external: true },
    { href: '/projects/', label: d.nav.projects },
    { href: '/blog/', label: d.nav.blog, empty: !hasPosts },
    { href: '/about/', label: d.nav.about },
  ].filter((i) => !(SITE.LAUNCH && i.prelaunch) && !i.empty);
  const isOn = (href: string) => (href === '/' ? path === '/' : path.startsWith(href.replace(/\/$/, '')));
  return (
    <header className="site"><div className="wrap">
      <Link className="brand" href={lp(loc, '/')} aria-label={d.nav.homeAria}><Logo />gustavguez</Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{d.nav.menu}</button>
      <nav className={`main${open ? ' open' : ''}`} id="nav" onClick={() => setOpen(false)}>
        {items.map((i) => i.external
          ? <a key={i.href} href={ext(i.href)} target="_blank" rel="noopener">{i.label}</a>
          : <Link key={i.href} href={lp(loc, i.href)} aria-current={isOn(i.href) ? 'page' : undefined}>{i.label}</Link>
        )}
        <Link className="btn btn-primary" href={lp(loc, '/projects/')}>{d.nav.cta}</Link>
      </nav>
      <div className="lang" role="group" aria-label={d.lang.label}>
        {LOCALES.map((l) => l === loc
          ? <span key={l} aria-current="true" lang={l}>{d.lang[l]}</span>
          : <a key={l} href={lp(l, switchMap[path]?.[l] ?? path)} hrefLang={l} lang={l} title={d.lang.switchTo}>{d.lang[l]}</a>)}
      </div>
    </div></header>
  );
}
