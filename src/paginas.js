import { Apoie } from './paginas/Apoie.jsx';
import { Educacao } from './paginas/Educacao.jsx';
import { Home } from './paginas/Home.jsx';
import { Inclusao } from './paginas/Inclusao.jsx';
import { OpenSource } from './paginas/OpenSource.jsx';
import { ParaEmpresas } from './paginas/ParaEmpresas.jsx';
import { Sobre } from './paginas/Sobre.jsx';

export const paginas = [
  {
    caminho: '/',
    titulo: 'Cumbuca Dev: entre na tecnologia pelo open source',
    descricao: 'Curso, livro e projetos open source gratuitos e em português, com foco em pessoas de grupos sub-representados na tecnologia.',
    Componente: Home,
  },
  {
    caminho: '/sobre/',
    titulo: 'Sobre nós | Cumbuca Dev',
    descricao: 'A história, a missão, os valores e o time da Cumbuca Dev.',
    Componente: Sobre,
  },
  {
    caminho: '/inclusao/',
    titulo: 'Núcleo Inclusão | Cumbuca Dev',
    descricao: 'Mentorias técnicas e de carreira e acesso gratuito a cursos para pessoas de grupos sub-representados na tecnologia.',
    Componente: Inclusao,
  },
  {
    caminho: '/educacao/',
    titulo: 'Núcleo Educação | Cumbuca Dev',
    descricao: 'Livro, cursos, repositórios, vídeos e blog para aprender e ensinar tecnologia com open source, em português.',
    Componente: Educacao,
  },
  {
    caminho: '/open-source/',
    titulo: 'Núcleo Open Source | Cumbuca Dev',
    descricao: 'Projetos open source da Cumbuca Dev, ScanAPI e Brazilian Utils, abertos a contribuições de todos os níveis.',
    Componente: OpenSource,
  },
  {
    caminho: '/para-empresas/',
    titulo: 'Para empresas | Cumbuca Dev',
    descricao: 'Palestras, programas de carreira e conexão com talentos diversos para a sua empresa.',
    Componente: ParaEmpresas,
  },
  {
    caminho: '/apoie/',
    titulo: 'Apoie | Cumbuca Dev',
    descricao: 'Apoie a Cumbuca Dev via Pix, Catarse ou GitHub Sponsors, com seu tempo ou compartilhando nosso trabalho.',
    Componente: Apoie,
  },
];

export const acharPagina = (caminho) => paginas.find((p) => p.caminho === caminho.replace(/\/?(index\.html)?$/, '/')) ?? paginas[0];
