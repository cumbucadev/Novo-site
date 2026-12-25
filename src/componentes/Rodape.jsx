import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconBrandYoutube, IconMail } from '@tabler/icons-react';
import { COMUNIDADE, EMAIL, menu } from '../dados.js';
import { Link } from './Link.jsx';

const contato = [
  { href: '/#contato', texto: 'Participe' },
  { href: `mailto:${EMAIL}`, texto: 'E-mail', Icone: IconMail },
  { href: COMUNIDADE, texto: 'Comunidade no GitHub', Icone: IconBrandGithub },
];

const redes = [
  { href: 'https://instagram.com/cumbucadev', texto: 'Instagram', Icone: IconBrandInstagram },
  { href: 'https://www.youtube.com/@CumbucaDev', texto: 'YouTube', Icone: IconBrandYoutube },
  { href: 'https://www.linkedin.com/company/cumbucadev/', texto: 'LinkedIn', Icone: IconBrandLinkedin },
  { href: 'https://github.com/cumbucadev', texto: 'GitHub', Icone: IconBrandGithub },
];

const Lista = ({ itens }) => (
  <ul>
    {itens.map(({ href, texto, Icone }) => (
      <li key={href}>
        <Link href={href} icone={!Icone}>
          {Icone && <Icone size={20} stroke={2} aria-hidden="true" />}
          {texto}
        </Link>
      </li>
    ))}
  </ul>
);

export function Rodape() {
  return (
    <footer>
      <div className="rodape">
        <div>
          <img src="/assets/logo-dark-transparent.svg" width="112" height="112" alt="Cumbuca Dev" loading="lazy" />
          <p>Conhecimento aberto. Impacto coletivo.</p>
        </div>
        <nav aria-label="Rodapé"><h2>Navegação</h2><Lista itens={menu} /></nav>
        <div><h2>Contato</h2><Lista itens={contato} /></div>
        <div><h2>Redes</h2><Lista itens={redes} /></div>
      </div>
      <p className="creditos">© Cumbuca Dev</p>
    </footer>
  );
}
