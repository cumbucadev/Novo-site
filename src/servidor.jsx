import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { acharPagina, paginas } from './paginas.js';

export { paginas };
export const renderizar = (caminho) => renderToString(<App pagina={acharPagina(caminho)} />);
