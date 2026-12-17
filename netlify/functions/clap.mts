// Suma aplausos (Netlify Blobs, store "claps").
//   POST /api/clap  { key, n }  → { key, count }    n = 1..10 aplausos de una vez
// Límite: 5 envíos por minuto por IP (rate limiting de Netlify; si se pasa, responde 429).
import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';
import KEYS from './claps-keys.json' with { type: 'json' };

const MAX_POR_ENVIO = 10;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export default async (req: Request) => {
  let body: { key?: unknown; n?: unknown };
  try { body = await req.json(); } catch { return json({ error: 'json inválido' }, 400); }
  const key = String(body.key ?? '');
  const n = Math.floor(Number(body.n));
  if (!KEYS.includes(key) || !(n >= 1 && n <= MAX_POR_ENVIO)) return json({ error: 'datos inválidos' }, 400);

  const store = getStore({ name: 'claps', consistency: 'strong' });
  const count = (Number((await store.get(key)) ?? 0) || 0) + n;
  await store.set(key, String(count));
  return json({ key, count });
};

export const config: Config = {
  path: '/api/clap',
  method: 'POST',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
