// variante: 'colunas' (grade) ou 'simples' (termo em cima do texto); sem variante, termo à esquerda.
export function Regras({ variante, children }) {
  return <dl className={variante ? `regras ${variante}` : 'regras'}>{children}</dl>;
}

export function Regra({ termo, children }) {
  return (
    <div>
      <dt>{termo}</dt>
      <dd className="pilha">{children}</dd>
    </div>
  );
}
