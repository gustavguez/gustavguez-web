// Lectura de aplausos (Netlify Blobs, store "claps").
//   GET /api/claps?key=blog/agente-reuniones-desde-cero   → { key, count }
//   GET /api/claps?token=SECRETO                          → { counts: { "blog/...": 12, ... } }  (stats privadas)
// El token sale de la variable de entorno CLAPS_STATS_TOKEN (Netlify → Site configuration → Environment variables).
import { timingSafeEqual } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import type { Config } from '@netlify/functions';
import KEYS from './claps-keys.json' with { type: 'json' };

// Compara el token en tiempo constante, para que no se pueda adivinar letra por letra midiendo cuánto tarda.
const sameSecret = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export default async (req: Request) => {
  const store = getStore({ name: 'claps', consistency: 'strong' });
  const read = async (key: string) => Number((await store.get(key)) ?? 0) || 0;
  const params = new URL(req.url).searchParams;

  const key = params.get('key');
  if (key) return KEYS.includes(key) ? json({ key, count: await read(key) }) : json({ error: 'clave desconocida' }, 404);

  const secret = Netlify.env.get('CLAPS_STATS_TOKEN');
  if (!secret || !sameSecret(params.get('token') ?? '', secret)) return json({ error: 'no autorizado' }, 401);
  const counts: Record<string, number> = {};
  for (const k of KEYS) counts[k] = await read(k);
  return json({ counts });
};

export const config: Config = { path: '/api/claps', method: 'GET' };
