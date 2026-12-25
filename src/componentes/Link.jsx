import { IconExternalLink } from '@tabler/icons-react';

export const ehExterno = (href) => /^https?:/.test(href);

// Todo link do site passa por aqui: os externos abrem em nova aba e avisam disso.
export function Link({ href, children, icone = true, ...resto }) {
  if (!ehExterno(href)) return <a href={href} {...resto}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...resto}>
      {children}
      {icone && (
        // O caractere invisível U+2060 impede que o ícone caia sozinho na linha seguinte.
        <span className="externo">{'\u2060'}<IconExternalLink size={16} stroke={2} aria-hidden="true" /></span>
      )}
      <span className="so-leitor"> (abre em nova aba)</span>
    </a>
  );
}

export function Botao({ vazado, ...resto }) {
  return <Link className={vazado ? 'btn vazado' : 'btn'} {...resto} />;
}
