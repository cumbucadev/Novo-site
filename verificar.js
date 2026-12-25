// Confere o site gerado em dist: links internos, âncoras, imagens e links externos em nova aba.
import { existsSync, globSync, readFileSync } from 'node:fs';

const erros = [];
const paginas = new Map(
  globSync('dist/**/index.html').map((arquivo) => {
    const caminho = '/' + arquivo.replaceAll('\\', '/').replace(/^dist\//, '').replace(/index\.html$/, '');
    return [caminho, readFileSync(arquivo, 'utf8')];
  }),
);

if (paginas.size === 0) erros.push('dist vazio: rode npm run build antes');

for (const [caminho, html] of paginas) {
  const erro = (texto) => erros.push(`${caminho}: ${texto}`);
  const h1 = html.match(/<h1[ >]/g)?.length ?? 0;
  if (h1 !== 1) erro(`${h1} h1`);
  if (/%[A-Z]+%/.test(html)) erro('marcador não substituído no head');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.indexOf(id) !== ids.lastIndexOf(id)) erro(`id repetido: ${id}`);

  for (const [tag, href] of html.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>/g)) {
    if (/^https?:/.test(href)) {
      if (!tag.includes('target="_blank"') || !tag.includes('noopener')) erro(`externo sem nova aba: ${href}`);
    } else if (!/^(mailto|tel):/.test(href)) {
      const [rota, ancora] = href.split('#');
      const destino = paginas.get(rota || caminho);
      if (!destino) erro(`página inexistente: ${href}`);
      else if (ancora && !destino.includes(`id="${ancora}"`)) erro(`âncora inexistente: ${href}`);
    }
  }
  for (const [, src] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g))
    if (!existsSync(`dist${src}`)) erro(`arquivo inexistente: ${src}`);
}

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`${paginas.size} páginas conferidas, sem erros`);
