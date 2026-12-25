import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { acharPagina } from './paginas.js';
import './estilos.css';

const raiz = document.getElementById('app');
const pagina = acharPagina(location.pathname);
const app = <App pagina={pagina} />;

// O build já traz o HTML pronto; no modo de desenvolvimento a página nasce aqui.
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else {
  document.title = pagina.titulo;
  createRoot(raiz).render(app);
}
