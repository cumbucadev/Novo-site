import { IconArrowRight, IconExternalLink, IconMail } from '@tabler/icons-react';
import { ehExterno, Link } from './Link.jsx';

// itens: [{ href, texto }]
export function ListaLinks({ itens }) {
  return (
    <ul className="links-lista">
      {itens.map(({ href, texto }) => {
        const Icone = href.startsWith('mailto:') ? IconMail : ehExterno(href) ? IconExternalLink : IconArrowRight;
        return (
          <li key={href}>
            <Link href={href} icone={false}>
              <span>{texto}</span>
              <Icone size={20} stroke={2} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
