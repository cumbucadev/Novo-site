import { Botao, Link } from '../componentes/Link.jsx';
import { Midia } from '../componentes/Midia.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';

const organizacoes = [
  {
    id: 'projetos',
    nome: 'Cumbuca Dev',
    lide: 'Centraliza iniciativas sociais, materiais educativos e ferramentas que facilitam a manutenção de projetos open source.',
    github: 'https://github.com/cumbucadev',
    projetos: [
      {
        nome: 'Cinema em POA',
        texto: 'Automatiza a coleta e a divulgação da programação das salas de cinema independentes de Porto Alegre, e facilita o acesso à cultura fora do circuito comercial.',
        tecnologias: 'Python, Flask, HTML, CSS e JavaScript.',
        links: [
          { href: 'https://cinemaempoa.com.br/', texto: 'Acesse o site' },
          { href: 'https://github.com/cumbucadev/cinemaempoa', texto: 'Contribua' },
        ],
      },
      {
        nome: 'Shared Workflows',
        texto: 'Workflows centralizados e reutilizáveis do GitHub Actions para padronizar a manutenção de projetos: atribuição de issues, validação de títulos de pull requests e fechamento de issues inativas.',
        tecnologias: 'GitHub Actions e Shell Script.',
        links: [
          { href: 'https://github.com/cumbucadev/shared-workflows/blob/main/README.md', texto: 'Utilize' },
          { href: 'https://github.com/cumbucadev/shared-workflows/blob/main/CONTRIBUTING.md', texto: 'Contribua' },
        ],
      },
      {
        nome: 'Agenda Palestrinha',
        texto: 'Reúne em um só lugar os períodos de submissão de palestras (CFPs) dos eventos de tecnologia. Ajuda mais pessoas a compartilharem conhecimento e amplia a diversidade nos palcos.',
        tecnologias: 'GitHub Actions e Liquido.',
        links: [
          { href: 'https://github.com/cumbucadev/agenda-palestrinha/blob/main/README.md', texto: 'Utilize' },
          { href: 'https://github.com/cumbucadev/agenda-palestrinha/blob/main/CONTRIBUTING.md', texto: 'Contribua' },
        ],
      },
    ],
  },
  {
    nome: 'ScanAPI',
    tom: 'lilas',
    lide: 'Ferramentas para automatizar testes, monitoramento e documentação de APIs de forma eficiente e confiável.',
    github: 'https://github.com/scanapi',
    projetos: [
      {
        nome: 'scanapi',
        texto: 'Biblioteca que executa testes de integração em APIs REST a partir de uma especificação em YAML ou JSON e gera um relatório que também serve de documentação. É mantida por uma comunidade com mais de 60 pessoas contribuidoras.',
        tecnologias: 'Python, Jinja2, HTML, CSS e JavaScript.',
        links: [
          { href: 'https://scanapi.dev/', texto: 'Conheça' },
          { href: 'https://github.com/scanapi/scanapi/blob/main/CONTRIBUTING.md', texto: 'Contribua' },
          { href: 'https://github.com/sponsors/scanapi', texto: 'Apoie' },
        ],
      },
    ],
  },
  {
    nome: 'Brazilian Utils',
    lide: 'Bibliotecas para validar, formatar e gerar dados com as particularidades do Brasil, como CPF, CNPJ e CEP.',
    github: 'https://github.com/brazilian-utils',
    projetos: [
      {
        nome: 'JavaScript',
        texto: <>O pacote <Link href="https://www.npmjs.com/package/@brazilian-utils/brazilian-utils">@brazilian-utils/brazilian-utils</Link>, para quem desenvolve em JavaScript ou TypeScript.</>,
        tecnologias: 'TypeScript e JavaScript.',
        links: [{ href: 'https://github.com/brazilian-utils/javascript', texto: 'Utilize e contribua' }],
      },
      {
        nome: 'Python',
        texto: <>O pacote <Link href="https://pypi.org/project/brutils/">brutils</Link>, a versão em Python do Brazilian Utils.</>,
        tecnologias: 'Python.',
        links: [
          { href: 'https://github.com/brazilian-utils/python', texto: 'Utilize' },
          { href: 'https://github.com/brazilian-utils/python/blob/main/CONTRIBUTING.md', texto: 'Contribua' },
        ],
      },
    ],
  },
];

export const OpenSource = () => (
  <>
    <Abertura
      titulo="Núcleo Open Source"
      lide="Projetos abertos em três organizações no GitHub, mantidos por pessoas voluntárias e à espera da sua primeira contribuição. Vale código, documentação, revisão ou ideia."
      visual={<img src="/assets/img/open-source.png" width="640" height="640" alt="Janelas de código e um cadeado aberto." />}
    >
      <Botao href="#projetos">Escolher um projeto</Botao>
    </Abertura>

    {organizacoes.map(({ id, nome, tom, lide, github, projetos }) => (
      <Secao key={nome} id={id} tom={tom} titulo={nome} lide={lide}>
        <Regras>
          {projetos.map((projeto) => (
            <Regra key={projeto.nome} termo={projeto.nome}>
              <p>{projeto.texto}</p>
              <p className="miudo"><strong>Tecnologias:</strong> {projeto.tecnologias}</p>
              <p className="links">
                {projeto.links.map(({ href, texto }) => <Link key={href} href={href}>{texto}</Link>)}
              </p>
            </Regra>
          ))}
        </Regras>
        <p className="links"><Link href={github}>Ver todos os repositórios no GitHub</Link></p>
      </Secao>
    ))}

    <Secao titulo="Parcerias no open source">
      <div>
        <Midia
          href="https://www.designliquido.com.br/"
          imagem={<img src="/assets/img/p-designliquido.png" width="400" height="84" alt="Design Líquido" loading="lazy" />}
        >
          <p>A Design Líquido impulsiona a evolução tecnológica da sociedade lusófona, com oportunidades de aprendizado em português para crianças, adolescentes e pessoas em situação de vulnerabilidade.</p>
          <p>
            Seus projetos de código aberto incluem <Link href="https://github.com/DesignLiquido/delegua">Delégua</Link>, linguagem de programação em português;{' '}
            <Link href="https://github.com/DesignLiquido/liquido">Liquido</Link>, para aplicações web;{' '}
            <Link href="https://github.com/DesignLiquido/lmht">LMHT</Link>, para marcação;{' '}
            <Link href="https://github.com/DesignLiquido/foles">FolEs</Link>, para folhas de estilo;{' '}
            <Link href="https://github.com/DesignLiquido/lincones">LinConEs</Link>, para consultas; e a{' '}
            <Link href="https://github.com/DesignLiquido/vscode">extensão para VS Code</Link>.
          </p>
        </Midia>
      </div>
      <p className="links"><Link href="/para-empresas/#contato">Propor uma parceria</Link></p>
    </Secao>

    <Secao tom="lilas" titulo="O time do núcleo">
      <div className="pilha">
        <p>O open source no Brasil ainda é pouco diverso, depende de poucas pessoas sobrecarregadas e tem barreiras para quem chega. Queremos mudar isso em conjunto, com práticas de quem vive o open source em âmbito internacional há anos.</p>
        <p>O time é formado por pessoas voluntárias que contribuem com um ou mais projetos. Algumas trouxeram seus próprios projetos para o núcleo, outras se juntaram a um que já existia. Qualquer pessoa pode participar.</p>
        <div className="acoes"><Botao href="/#contato">Quero participar</Botao></div>
      </div>
    </Secao>
  </>
);
