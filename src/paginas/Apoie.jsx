import { Copiar } from '../componentes/Copiar.jsx';
import { Botao, Link } from '../componentes/Link.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { emailSobre } from '../dados.js';

const CHAVE_PIX = 'apoio.cumbucadev@gmail.com';
const SPONSORS = 'https://github.com/sponsors/cumbucadev';

const pratos = [
  { id: 423947, valor: 5, nome: 'Grão de Arroz', texto: 'Cada grãozinho conta. Com sua ajuda, começamos a encher a cumbuca.', recompensa: 'agradecimento especial nos commits do GitHub.' },
  { id: 423952, valor: 10, nome: 'Pão de Queijo', texto: 'Pequeno no tamanho, grande na saciedade.', recompensa: 'a anterior, mais destaque na seção de apoiadores do site.' },
  { id: 423954, valor: 20, nome: 'Feijão Tropeiro', texto: 'Aqui começa a ficar saboroso, com mais sustância para os projetos.', recompensa: 'as anteriores, mais uma playlist exclusiva de músicas brasileiras no Spotify.' },
  { id: 426507, valor: 50, nome: 'Baião de Dois', texto: 'Agora a cumbuca transborda de sabor e oportunidades.', recompensa: 'as anteriores, mais uma mentoria individual ou consultoria on-line em grupo com a equipe.' },
  { id: 426508, valor: 100, nome: 'Feijoada Completa', texto: 'Uma feijoada repleta de recursos para apoiar quem está começando na TI.', recompensa: 'as anteriores, mais uma palestra on-line para sua equipe ou comunidade e um post dedicado no Instagram e no YouTube.' },
];

const sobremesas = [
  { id: 426514, valor: 50, nome: 'Canjica', texto: 'Cobre os custos do Canva (R$ 290 por ano).' },
  { id: 426513, valor: 60, nome: 'Quindim', texto: 'Cobre os custos do nosso domínio (R$ 312 por ano).' },
  { id: 426512, valor: 70, nome: 'Brigadeiro', texto: 'Cobre os custos do Google One (R$ 389,90 por ano).' },
  { id: 426515, valor: 500, nome: 'Cumbuca de Açaí', texto: 'Cobre um mês de internet, água e luz do nosso home office.', recompensa: 'uma palestra on-line e um post dedicado no Instagram e no YouTube.' },
];

const apoiadores = [
  { usuario: 'cadubentzen', imagem: 'ap-cadu.png' },
  { usuario: 'dinalivia', imagem: 'ap-dina.png' },
  { usuario: 'leonelsanchesdasilva', imagem: 'ap-leonel.png' },
  { usuario: 'ogabrielluiz', imagem: 'ap-gabriel.png' },
];

const Niveis = ({ itens, periodo, rotulo }) => (
  <ul className="niveis">
    {itens.map(({ id, valor, nome, texto, recompensa }) => (
      <li key={id}>
        <p className="valor">US$ {valor}<small>{periodo}</small></p>
        <div><h3>{nome}</h3><p>{texto}</p></div>
        {recompensa && <p><strong>{rotulo}:</strong> {recompensa}</p>}
        <Botao vazado href={`${SPONSORS}/sponsorships?tier_id=${id}&preview=false`} aria-label={`Escolher ${nome} (abre em nova aba)`}>Escolher</Botao>
      </li>
    ))}
  </ul>
);

export const Apoie = () => (
  <>
    <Abertura
      titulo="Encha essa cumbuca"
      lide="Seu apoio mantém cursos, mentorias e projetos open source para pessoas de grupos sub-representados. Dá para ajudar com dinheiro, tempo ou divulgação."
      visual={<img src="/assets/img/mentoria-tecnica.png" width="560" height="560" alt="Uma pessoa estende a mão para ajudar outra a subir uma escada." />}
    >
      <Botao href="#financeiro">Apoiar com dinheiro</Botao>
      <Botao vazado href="#participe">Apoiar com tempo</Botao>
    </Abertura>

    <Secao titulo="O que seu apoio mantém">
      <Regras>
        <Regra termo="Carreira e vagas">Orientação para que pessoas de grupos sub-representados alcancem posições de liderança. Também divulgamos vagas na comunidade e apoiamos quem se candidata.</Regra>
        <Regra termo="Código aberto">Projetos que criamos e mantemos, usados como ferramenta de ensino e experiência prática.</Regra>
        <Regra termo="Produção de conteúdo">Conteúdos técnicos e sobre carreira, diversidade e inclusão.</Regra>
      </Regras>
    </Secao>

    <Secao id="financeiro" tom="lilas">
      <div className="duas larga">
        <div className="pilha">
          <h2>Pix</h2>
          <p>Qualquer valor, direto para nós e sem intermediários. O montante vai integralmente para as iniciativas.</p>
          <div className="pix">
            <img src="/assets/img/pix.png" width="280" height="280" alt="QR code do Pix da Cumbuca Dev." loading="lazy" />
            <dl>
              <dt>Chave Pix</dt><dd>{CHAVE_PIX}</dd>
              <dt>Titular</dt><dd>27.209.730 MARIA ANTONIA DE AZEVEDO MAIA E RAMOS</dd>
              <dt>CNPJ</dt><dd>27.209.730/0001-53</dd>
              <dt>Banco</dt><dd>NU PAGAMENTOS</dd>
            </dl>
          </div>
          <Copiar texto={CHAVE_PIX}>Copiar chave Pix</Copiar>
        </div>
        <div className="pilha">
          <h2>Catarse</h2>
          <p>Apoie pela nossa página no Catarse.</p>
          <img src="/assets/img/catarse.png" width="399" height="130" alt="Catarse" loading="lazy" />
          <div className="acoes"><Botao href="https://www.catarse.me/cumbucadev">Apoiar no Catarse</Botao></div>
        </div>
      </div>
    </Secao>

    <Secao titulo="GitHub Sponsors">
      <p>Doação única ou mensal, de qualquer lugar, com uma conta no GitHub. Todo o valor é destinado a nós.</p>
      <div className="bloco pilha">
        <h3>Todo mês: pratos brasileiros</h3>
        <p>Porque saco vazio não para em pé. Cada nível enche um pouco mais a cumbuca.</p>
        <Niveis itens={pratos} periodo="por mês" rotulo="Recompensa" />
        <div className="acoes"><Botao href={`${SPONSORS}?frequency=recurring`}>Doar outro valor por mês</Botao></div>
      </div>
      <div className="bloco pilha">
        <h3>Uma vez só: sobremesas</h3>
        <p>Depois de matar a fome, sempre dá vontade de um docinho. Cada doce cobre um custo real, e todos têm como recompensa um agradecimento nas redes sociais e uma menção no site como “Doce Apoio”.</p>
        <Niveis itens={sobremesas} periodo="uma vez" rotulo="Recompensa extra" />
        <div className="acoes"><Botao href={`${SPONSORS}?frequency=one-time`}>Doar outro valor uma vez</Botao></div>
      </div>
    </Secao>

    <Secao id="participe" tom="roxo" titulo="Participe">
      <Regras>
        <Regra termo="Seja uma pessoa mentora">
          <p>Compartilhe seu conhecimento orientando pessoas de grupos sub-representados.</p>
          <p className="links"><Link href={emailSobre('Quero ser pessoa mentora')}>Quero ser pessoa mentora</Link></p>
        </Regra>
        <Regra termo="Contribua com código">
          <p>Mesmo com conhecimentos básicos de programação, você já pode ajudar nos nossos projetos. Se não souber por onde começar, mostramos os primeiros passos.</p>
          <p className="links">
            <Link href="/open-source/">Ver projetos</Link>
            <Link href={emailSobre('Quero contribuir com código')}>Pedir ajuda para começar</Link>
          </p>
        </Regra>
        <Regra termo="Quero ajudar, mas não sei como">
          <p>Vamos encontrar juntos a melhor forma de contribuir com seu tempo, habilidades ou ideias.</p>
          <p className="links"><Link href="/#contato">Conversar com a gente</Link></p>
        </Regra>
        <Regra termo="Traga sua empresa">
          <p>Sua empresa ou organização pode ser parceira da Cumbuca Dev.</p>
          <p className="links"><Link href="/para-empresas/#contato">Entrar em contato</Link></p>
        </Regra>
      </Regras>
    </Secao>

    <Secao titulo="Compartilhe nosso trabalho">
      <p>
        Marque a Cumbuca Dev no <Link href="https://instagram.com/cumbucadev">Instagram</Link>, comente e compartilhe os vídeos do{' '}
        <Link href="https://www.youtube.com/@CumbucaDev">YouTube</Link>, dê estrelas e mande ideias para os projetos no{' '}
        <Link href="https://github.com/cumbucadev">GitHub</Link> e divulgue os textos do{' '}
        <Link href="https://cumbuca.dev/blog/">blog</Link>.
      </p>
    </Secao>

    <Secao tom="lilas" titulo="Quem já apoia">
      <p>Agradecemos a todas as pessoas que apoiam a Cumbuca Dev e acreditam na nossa missão.</p>
      <div className="apoiadores">
        {apoiadores.map(({ usuario, imagem }) => (
          <Link key={usuario} href={`https://github.com/${usuario}`} icone={false}>
            <img src={`/assets/img/${imagem}`} width="240" height="426" alt={`@${usuario}`} loading="lazy" />
          </Link>
        ))}
      </div>
    </Secao>
  </>
);
