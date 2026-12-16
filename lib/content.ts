// Lee los artículos y proyectos desde /content (archivos Markdown con frontmatter).
// Idiomas: `slug.md` es la versión en español y `slug.en.md` la versión en inglés.
// Si falta la versión en inglés, la web en inglés muestra la de español (marcada con `lang: 'es'`).
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeShiki from '@shikijs/rehype';
import rehypeStringify from 'rehype-stringify';

import type { Locale } from './i18n';

const ROOT = path.join(process.cwd(), 'content');

// Los links externos (http/https) de los .md se abren en otra pestaña.
type HNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HNode[] };
function rehypeExternalLinks() {
  return (tree: HNode) => {
    const walk = (n: HNode) => {
      if (n.type === 'element' && n.tagName === 'a' && /^https?:\/\//.test(String(n.properties?.href ?? ''))) {
        n.properties = { ...n.properties, target: '_blank', rel: ['noopener'] };
      }
      n.children?.forEach(walk);
    };
    walk(tree);
  };
}
const IS_DEV = process.env.NODE_ENV === 'development';

export type Post = {
  id: string;             // nombre del archivo: el mismo en los dos idiomas
  slug: string;           // URL en este idioma: el campo `slug:` del archivo, o el id si no tiene
  title: string;
  description: string;
  date?: string;          // AAAA-MM-DD. Sin fecha = "Borrador"
  tag: string;
  readingTime?: string;
  project?: string;       // slug de un proyecto para vincularlo
  draft?: boolean;        // true = no se publica
  example?: boolean;      // true = solo se ve con `npm run dev`
  lang: Locale;           // idioma en el que está escrito este texto
  body: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description?: string;   // meta description para Google (máx. ~160 caracteres); si falta se usa summary
  status: string;
  statusTone: 'ok' | 'prod' | 'soon';
  stack: string[];
  started: string;
  order: number;
  cover?: string;
  links: { label: string; url: string }[];
  cta?: { label: string; url: string }; // botón flotante "Abrir" en la página del proyecto
  log: { when: string; text: string; done?: boolean }[];
  lang: Locale;
  body: string;
};

// Devuelve un archivo por slug, en el idioma pedido si existe (slug.en.md) o en español (slug.md).
function readDir(dir: string, loc: Locale) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  const files = fs.readdirSync(full).filter((f) => f.endsWith('.md'));
  return files
    .filter((f) => !/\.[a-z]{2}\.md$/.test(f))
    .map((f) => {
      const slug = f.replace(/\.md$/, '');
      const tr = `${slug}.${loc}.md`;
      const pick = loc !== 'es' && files.includes(tr) ? tr : f;
      const { data, content } = matter(fs.readFileSync(path.join(full, pick), 'utf8'));
      return { slug, data, body: content, file: `${dir}/${pick}`, lang: (pick === f ? 'es' : loc) as Locale };
    });
}

function need(data: Record<string, unknown>, keys: string[], file: string) {
  for (const k of keys) if (data[k] === undefined || data[k] === '') throw new Error(`Falta "${k}" en content/${file}`);
}

const toDate = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : d ? String(d) : undefined);

export function getPosts(loc: Locale = 'es'): Post[] {
  return readDir('blog', loc)
    .map(({ slug, data, body, file, lang }) => {
      need(data, ['title', 'description', 'tag'], file);
      const url = typeof data.slug === 'string' && data.slug ? data.slug : slug;
      return { ...(data as Omit<Post, 'id' | 'slug' | 'body' | 'lang'>), date: toDate(data.date), id: slug, slug: url, body, lang };
    })
    .filter((p) => !p.draft && (IS_DEV || !p.example))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

export function getProjects(loc: Locale = 'es'): Project[] {
  return readDir('projects', loc)
    .map(({ slug, data, body, file, lang }) => {
      need(data, ['name', 'summary', 'status', 'started'], file);
      return { statusTone: 'prod', stack: [], order: 0, links: [], log: [], ...data, slug, body, lang } as unknown as Project;
    })
    .sort((a, b) => a.order - b.order);
}

// La ruta de un artículo en cada idioma (sin el prefijo /es): { en: '/blog/english-slug/', es: '/blog/slug-en-espanol/' }.
// Sirve para el selector EN / ES, el hreflang y el sitemap.
export function postPaths(id: string): Record<Locale, string> {
  const find = (loc: Locale) => getPosts(loc).find((p) => p.id === id)?.slug ?? id;
  return { en: `/blog/${find('en')}/`, es: `/blog/${find('es')}/` };
}

// Rutas de artículos que cambian entre idiomas: ruta en un idioma → ruta en el otro (sin prefijo).
export function postSwitchMap(): Record<string, Partial<Record<Locale, string>>> {
  const map: Record<string, Partial<Record<Locale, string>>> = {};
  for (const p of getPosts('es')) {
    const paths = postPaths(p.id);
    if (paths.en !== paths.es) { map[paths.en] = paths; map[paths.es] = paths; }
  }
  return map;
}

export async function renderMarkdown(md: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeExternalLinks)
    .use(rehypeShiki, {
      theme: 'github-dark',
      langs: ['python', 'javascript', 'typescript', 'tsx', 'bash', 'console', 'json', 'html', 'css', 'php', 'sql', 'yaml'],
      defaultLanguage: 'text',
      fallbackLanguage: 'text',
    })
    .use(rehypeStringify)
    .process(md);
  return String(file);
}

export { formatDate, toneClass } from './format';
