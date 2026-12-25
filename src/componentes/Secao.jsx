// tom: 'roxo', 'lilas' ou 'marrom'; sem tom, a seção fica no fundo da página.
export function Secao({ id, tom, titulo, lide, children }) {
  return (
    <section className={tom ? `secao ${tom}` : 'secao'} id={id}>
      {titulo && <h2>{titulo}</h2>}
      {lide && <p className="lide">{lide}</p>}
      {children}
    </section>
  );
}

// visual: ilustração, foto ou cumbuca ao lado do título. children: botões.
export function Abertura({ titulo, lide, tom = 'lilas', home, visual, children }) {
  return (
    <section className={`abertura ${tom}${home ? ' home' : ''}`}>
      <div className="pilha">
        <h1>{titulo}</h1>
        <p className="lide">{lide}</p>
        <div className="acoes">{children}</div>
      </div>
      {visual}
    </section>
  );
}
