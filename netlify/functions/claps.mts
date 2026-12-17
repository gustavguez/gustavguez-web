// Aplausos de artículos y proyectos, guardados en Netlify Blobs (store "claps").
//   GET  /api/claps?key=blog/agente-reuniones-desde-cero  → { key, count }
//   GET  /api/claps                                       → { counts: { "blog/...": 12, ... } }  (las stats)
//   POST /api/claps  { key, n }                           → { key, count }   (n = 1..10 aplausos de una vez)
import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';

const KEY = /^(blog|projects)\/[a-z0-9-]{1,120}$/;
const MAX_POR_ENVIO = 10;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export default async (req: Request) => {
  const store = getStore({ name: 'claps', consistency: 'strong' });
  const read = async (key: string) => Number((await store.get(key)) ?? 0) || 0;

  if (req.method === 'GET') {
    const key = new URL(req.url).searchParams.get('key');
    if (key) return KEY.test(key) ? json({ key, count: await read(key) }) : json({ error: 'key inválida' }, 400);
    const { blobs } = await store.list();
    const counts: Record<string, number> = {};
    for (const b of blobs) counts[b.key] = await read(b.key);
    return json({ counts });
  }

  if (req.method === 'POST') {
    let body: { key?: unknown; n?: unknown };
    try { body = await req.json(); } catch { return json({ error: 'json inválido' }, 400); }
    const key = String(body.key ?? '');
    const n = Math.floor(Number(body.n));
    if (!KEY.test(key) || !(n >= 1 && n <= MAX_POR_ENVIO)) return json({ error: 'datos inválidos' }, 400);
    const count = (await read(key)) + n;
    await store.set(key, String(count));
    return json({ key, count });
  }

  return json({ error: 'método no permitido' }, 405);
};

export const config: Config = { path: '/api/claps' };
