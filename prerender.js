// Gera um HTML pronto por página, para busca, compartilhamento e uso sem JavaScript.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const modelo = await readFile('dist/index.html', 'utf8');
// Cache próprio: o padrão é o do npm run dev, que este script apagaria.
const vite = await createServer({ cacheDir: 'node_modules/.vite-prerender', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
const { paginas, renderizar } = await vite.ssrLoadModule('/src/servidor.jsx');

const escapar = (texto) => texto.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

for (const { caminho, titulo, descricao } of paginas) {
  const html = modelo
    .replaceAll('%TITULO%', () => escapar(titulo))
    .replaceAll('%DESCRICAO%', () => escapar(descricao))
    .replaceAll('%CAMINHO%', caminho)
    .replace('<!--app-->', () => renderizar(caminho));
  await mkdir(`dist${caminho}`, { recursive: true });
  await writeFile(`dist${caminho}index.html`, html);
}

await vite.close();
console.log(`${paginas.length} páginas geradas`);
