import { Rodape } from './componentes/Rodape.jsx';
import { Topo } from './componentes/Topo.jsx';

export function App({ pagina }) {
  const Conteudo = pagina.Componente;
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Topo atual={pagina.caminho} />
      <main id="conteudo"><Conteudo /></main>
      <Rodape />
    </>
  );
}
