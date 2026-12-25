# Site da Cumbuca Dev

React com Vite. O build gera um HTML pronto para cada página.

```sh
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm test         # confere links, âncoras e imagens de dist/
```

- `src/paginas/`: uma página por arquivo. Rotas, títulos e descrições ficam em `src/paginas.js`.
- `src/componentes/`: componentes compartilhados. Use sempre `Link` ou `Botao`: links externos abrem em nova aba.
- `src/estilos.css`: cores, tamanhos de texto e espaços ficam nas variáveis do início. Não crie tamanhos fora delas.
- Ícones: `@tabler/icons-react`, sempre por `src/icones.js`. Para usar um novo, acrescente uma linha lá.
