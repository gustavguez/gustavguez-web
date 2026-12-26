// Arma la sección «Fuentes» del proyecto Ciudadela 3D a partir de js/data.js del repo ciudadela-3d.
//   node scripts/fuentes-ciudadela.mjs ../ciudadela-3d
// Reescribe lo que hay entre <!-- fuentes:inicio --> y <!-- fuentes:fin --> en los dos idiomas. No editar esa parte a mano.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const mapa = process.argv[2] ?? '../ciudadela-3d';
const { FUENTES } = await import(pathToFileURL(path.resolve(mapa, 'js/data.js')).href);

const CODIGO = ['S33', 'S34', 'S35'];
const LIBROS = ['S9', 'S14', 'S18', 'S19', 'S27', 'S30', 'S31', 'S32', 'S36', 'S68'];
const GRUPOS = [
  { es: 'Planos y catastros', en: 'Maps and land registries', va: (k, f) => f.tipo === 'plano' && !CODIGO.includes(k) },
  { es: 'Libros y estudios', en: 'Books and studies', va: (k) => LIBROS.includes(k) },
  { es: 'Artículos y páginas', en: 'Articles and web pages', va: (k, f) => f.tipo === 'texto' && !LIBROS.includes(k) && !CODIGO.includes(k) },
  { es: 'Fotos y grabados', en: 'Photos and engravings', va: (k, f) => ['foto', 'grabado'].includes(f.tipo) },
  { es: 'Datos abiertos y código', en: 'Open data and code', va: (k, f) => f.tipo === 'datos' || CODIGO.includes(k) },
];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (url, texto) => `<a href="${esc(url)}">${texto}</a>`;

function fila(k, f, loc) {
  const urls = [f.url, f.url2, f.url3].flatMap((u) => u?.match(/https?:\/\/[^\s;]+/g) ?? []);
  const otros = urls.slice(1).map((u, i) => link(u, `${loc === 'es' ? 'otro enlace' : 'another link'}${urls.length > 2 ? ` ${i + 1}` : ''}`));
  const titulo = urls[0] ? link(urls[0], esc(f.titulo)) : esc(f.titulo);
  return `<li><b>${k}</b> ${titulo}${f.autor ? `. ${esc(f.autor)}` : ''}${otros.length ? ` (${otros.join(', ')})` : ''}</li>`;
}

const todas = Object.entries(FUENTES).sort((a, b) => a[0].slice(1) - b[0].slice(1));
const repartidas = GRUPOS.map((g) => todas.filter(([k, f]) => g.va(k, f)));
const n = repartidas.flat().length;
if (n !== todas.length || new Set(repartidas.flat().map(([k]) => k)).size !== n) throw new Error('Hay fuentes sin grupo o repetidas');
const conLink = todas.filter(([, f]) => f.url).length;

const TEXTO = {
  es: `<h2 id="fuentes">Las ${n} fuentes</h2>\n\nÉstas son todas las fuentes del mapa, con el mismo número que llevan en la ficha de cada lugar. ${conLink} tienen enlace para que las consultes. Las otras ${n - conLink} van sin enlace.`,
  en: `<h2 id="fuentes">All ${n} sources</h2>\n\nThese are all the sources behind the map, with the same number they carry on each place’s card. ${conLink} have a link so you can check them. The other ${n - conLink} are listed without one. Titles and authors appear as they do in the map, mostly in Spanish.`,
};
for (const loc of ['es', 'en']) {
  const file = `content/projects/ciudadela-3d${loc === 'es' ? '' : '.en'}.md`;
  const md = fs.readFileSync(file, 'utf8');
  const listas = GRUPOS.map((g, i) => `<details class="fuentes">\n<summary>${g[loc]} (${repartidas[i].length})</summary>\n<ul>\n${repartidas[i].map(([k, f]) => fila(k, f, loc)).join('\n')}\n</ul>\n</details>`);
  const bloque = `<!-- fuentes:inicio -->\n${TEXTO[loc]}\n\n${listas.join('\n\n')}\n<!-- fuentes:fin -->`;
  const marca = /<!-- fuentes:inicio -->[\s\S]*<!-- fuentes:fin -->/;
  fs.writeFileSync(file, marca.test(md) ? md.replace(marca, () => bloque) : `${md.trimEnd()}\n\n${bloque}\n`);
}
console.log(n, 'fuentes,', conLink, 'con enlace:', repartidas.map((r) => r.length).join(' + '));
