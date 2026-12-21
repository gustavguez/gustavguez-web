// Arma la lista de claves que aceptan los aplausos (blog/<id> y projects/<id>) a partir de content/.
// Corre sola antes de cada build (script "prebuild"). Así nadie puede crear claves inventadas.
import fs from 'node:fs';
const keys = ['blog', 'projects'].flatMap((dir) =>
  (fs.existsSync(`content/${dir}`) ? fs.readdirSync(`content/${dir}`) : [])
    .filter((f) => f.endsWith('.md') && !/\.[a-z]{2}\.md$/.test(f))
    .map((f) => `${dir}/${f.replace(/\.md$/, '')}`),
);
fs.writeFileSync('netlify/functions/claps-keys.json', JSON.stringify(keys, null, 2) + '\n');
console.log(`claps-keys: ${keys.length} claves`);
