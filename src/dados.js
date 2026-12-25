export const EMAIL = 'cumbucadev@gmail.com';
export const COMUNIDADE = 'https://github.com/cumbucadev/comunidade/discussions';
export const LIVRO = 'https://git-e-github.para-humanos.cumbuca.dev/';
export const GITHUB_ESSENTIALS = 'https://linuxtips.io/treinamento/github-essentials/';

export const emailSobre = (assunto) => `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}`;

export const menu = [
  { href: '/sobre/', texto: 'Sobre' },
  { href: '/inclusao/', texto: 'Inclusão' },
  { href: '/educacao/', texto: 'Educação' },
  { href: '/open-source/', texto: 'Open Source' },
  { href: '/para-empresas/', texto: 'Para empresas' },
  { href: '/apoie/', texto: 'Apoie' },
  { href: 'https://cumbuca.dev/blog/', texto: 'Blog' },
];
