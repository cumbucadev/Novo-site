// Linha com imagem à esquerda. href transforma a imagem em link (logos de parceiras).
import { Link } from './Link.jsx';

export function Midia({ id, imagem, href, children }) {
  return (
    <div className="midia" id={id}>
      {href ? <Link href={href} icone={false}>{imagem}</Link> : imagem}
      <div className="pilha">{children}</div>
    </div>
  );
}
