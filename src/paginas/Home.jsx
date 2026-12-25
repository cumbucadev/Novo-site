import { EmailDireto } from '../componentes/EmailDireto.jsx';
import { Botao, Link } from '../componentes/Link.jsx';
import { ListaLinks } from '../componentes/ListaLinks.jsx';
import { Nivel } from '../componentes/Nivel.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { COMUNIDADE, emailSobre, GITHUB_ESSENTIALS, LIVRO } from '../dados.js';

const cumbuca = [
  { foto: 'camila', altura: 400, nome: 'Camila Maia', papel: 'Cofundadora' },
  { foto: 'maria', altura: 400, nome: 'Maria Antônia Maia', papel: 'Aprendiz' },
  { foto: 'dina', largura: 360, altura: 360, nome: 'Dina Nogueira', papel: 'Líder' },
  { foto: 'maite', altura: 711, nome: 'Maitê Capistrano Refosco', papel: 'Iniciante' },
  { foto: 'melissa', altura: 711, nome: 'Melissa Weber Mendonça', papel: 'Mentora' },
];

const passos = [
  {
    titulo: 'Faça o GitHub Essentials',
    texto: 'Curso gratuito com Camila e Maria Antônia na LINUXtips. São mais de 15 horas de aula para quem está começando.',
    href: GITHUB_ESSENTIALS,
    acao: 'Começar o curso',
  },
  {
    titulo: 'Erre à vontade no GitCaos',
    texto: 'Um repositório feito para praticar Git e GitHub testando e errando, com desafios em português.',
    href: 'https://github.com/cumbucadev/gitcaos',
    acao: 'Abrir o GitCaos',
  },
  {
    titulo: 'Contribua com um projeto',
    texto: 'Escolha um dos nossos projetos e mande sua primeira contribuição. Vale código, texto ou ideia.',
    href: '/open-source/#projetos',
    acao: 'Escolher um projeto',
  },
];

const rostos = [
  { id: 'bruna', altura: 400, nome: 'Bruna' },
  { id: 'camila', altura: 400, nome: 'Camila' },
  { id: 'dina', largura: 360, altura: 360, nome: 'Dina' },
  { id: 'lais', altura: 400, nome: 'Laís' },
  { id: 'maite', altura: 711, nome: 'Maitê' },
  { id: 'maria', altura: 400, nome: 'Maria Antônia' },
  { id: 'marina', altura: 533, nome: 'Marina' },
  { id: 'melissa', altura: 711, nome: 'Melissa' },
  { id: 'rafaela', altura: 400, nome: 'Rafaela' },
];

const parceiras = [
  { href: 'https://www.designliquido.com.br/', logo: 'p-designliquido', largura: 400, altura: 84, nome: 'Design Líquido' },
  { href: 'https://linuxtips.io/', logo: 'p-linuxtips', largura: 400, altura: 225, nome: 'LINUXtips' },
  { href: 'https://ulivre.dev/', logo: 'p-ubl', largura: 398, altura: 201, nome: 'Universidade Brasileira Livre' },
  { href: 'https://www.porteratech.com.br/', logo: 'p-portera', largura: 400, altura: 168, nome: 'PorteraTech' },
];

export function Home() {
  return (
    <>
      <Abertura
        home
        tom="roxo"
        titulo="Entre na tecnologia pelo open source."
        lide="Aqui você encontra curso, livro e projetos reais para praticar, de graça e em português. Nosso foco são pessoas de grupos sub-representados, que historicamente encontram mais barreiras para entrar na área."
        visual={
          <ul className="cumbuca" aria-label="Pessoas do time, da iniciante à mentora">
            {cumbuca.map(({ foto, largura = 400, altura, nome, papel }) => (
              <li key={foto}>
                <img src={`/assets/img/${foto}.jpg`} width={largura} height={altura} alt={nome} />
                <span>{papel}</span>
              </li>
            ))}
          </ul>
        }
      >
        <Botao href="#comece">Comece de graça</Botao>
        <Botao vazado href="#contato">Participe da comunidade</Botao>
      </Abertura>

      <Secao id="barreiras" titulo="O ciclo que a gente quer quebrar">
        <div className="ciclo">
          <p>Não consigo trabalho</p>
          <div className="porque">
            <svg viewBox="0 0 132 32" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M4 28C40 0 92 0 124 24M124 6v20h-20" /></svg>
            <span>porque</span>
            <svg viewBox="0 0 132 32" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M128 4C92 32 40 32 8 8M8 26V6h20" /></svg>
          </div>
          <p>Não tenho experiência</p>
        </div>
        <div className="duas centro bloco">
          <img src="/assets/img/primas.jpg" width="550" height="363" alt="Foto de infância de Camila e Maria Antônia embaixo de uma árvore no quintal." loading="lazy" />
          <div className="pilha">
            <h3>Foi assim com Maria Antônia</h3>
            <p className="lide">Ela estudava muito e não encontrava uma oportunidade em TI. Camila, sua prima e mentora, usou o open source para mostrar que aquele conhecimento já tinha valor no mercado.</p>
            <p>Daí nasceu a Cumbuca Dev.</p>
            <p className="links"><Link href="/sobre/">Leia a história completa</Link></p>
          </div>
        </div>
      </Secao>

      <Secao id="comece" tom="lilas" titulo="Do primeiro commit ao projeto real">
        <ol className="cartoes">
          {passos.map(({ titulo, texto, href, acao }, i) => (
            <li key={titulo} className={`cartao ${i ? 'creme' : 'roxo'}`}>
              <Nivel cheio={i + 1} />
              <h3>{titulo}</h3>
              <p>{texto}</p>
              <Botao vazado={i > 0} href={href}>{acao}</Botao>
            </li>
          ))}
        </ol>
        <p>Prefere ler? O livro <Link href={LIVRO}>Git e GitHub para Humanos</Link> é gratuito e não exige experiência em tecnologia.</p>
      </Secao>

      <Secao id="nucleos" titulo="Três núcleos, uma cumbuca">
        <div className="cartoes" style={{ '--colunas': 2 }}>
          <article className="cartao roxo">
            <div className="cabeca-cartao">
              <img src="/assets/img/inclusao.png" width="640" height="640" alt="" loading="lazy" />
              <h3>Inclusão</h3>
            </div>
            <p>Mentoria com profissionais voluntários e acesso gratuito a cursos pagos, para pessoas de grupos sub-representados.</p>
            <ListaLinks
              itens={[
                { href: '/inclusao/#cursos', texto: 'Cursos com acesso gratuito' },
                { href: '/inclusao/#mentoria-tecnica', texto: 'Mentoria técnica' },
                { href: '/inclusao/#mentoria-carreira', texto: 'Mentoria de carreira' },
              ]}
            />
            <Botao href="/inclusao/">Conheça o Núcleo Inclusão</Botao>
          </article>
          <article className="cartao lilas">
            <div className="cabeca-cartao">
              <img src="/assets/img/educacao.png" width="640" height="640" alt="" loading="lazy" />
              <h3>Educação</h3>
            </div>
            <p>Material em português para aprender no seu ritmo e, depois, ensinar o que aprendeu.</p>
            <ListaLinks
              itens={[
                { href: '/educacao/#cursos', texto: 'Cursos sobre GitHub' },
                { href: 'https://github.com/cumbucadev/PRimeiro-fork', texto: 'Treine seu PRimeiro Fork' },
                { href: 'https://www.youtube.com/@CumbucaDev', texto: 'Canal no YouTube' },
              ]}
            />
            <Botao href="/educacao/">Conheça o Núcleo Educação</Botao>
          </article>
          <article className="cartao marrom inteiro">
            <div className="duas">
              <div className="pilha">
                <div className="cabeca-cartao">
                  <img src="/assets/img/open-source.png" width="640" height="640" alt="" loading="lazy" />
                  <h3>Open Source</h3>
                </div>
                <p>Projetos mantidos pela comunidade e abertos a quem quer contribuir, da primeira issue em diante.</p>
                <div className="acoes"><Botao href="/open-source/">Conheça o Núcleo Open Source</Botao></div>
              </div>
              <Regras variante="simples">
                <Regra termo={<Link href="https://github.com/scanapi/scanapi">ScanAPI</Link>}>Testa e documenta APIs. Mais de 60 pessoas já contribuíram.</Regra>
                <Regra termo={<Link href="https://github.com/brazilian-utils/python">Brazilian Utils em Python</Link>}>Valida CPF, CNPJ e CEP. Mais de 40 pessoas já contribuíram.</Regra>
                <Regra termo={<Link href="https://github.com/cumbucadev/cinemaempoa">Cinema em POA</Link>}>Reúne a programação dos cinemas independentes de Porto Alegre. Mais de 20 pessoas já contribuíram.</Regra>
              </Regras>
            </div>
          </article>
        </div>
      </Secao>

      <Secao id="quem" titulo="Quem faz a Cumbuca" lide="O time reúne de aprendizes a quem mantém projetos open source há anos.">
        <ul className="rostos">
          {rostos.map(({ id, largura = 400, altura, nome }) => (
            <li key={id}>
              <Link href={`/sobre/#${id}`}>
                <img src={`/assets/img/${id}.jpg`} width={largura} height={altura} alt="" loading="lazy" />
                <span>{nome}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao tom="lilas">
        <div className="duas centro">
          <img src="/assets/img/palestra.jpg" width="1100" height="733" alt="Camila Maia palestrando no palco da Python Brasil 2023." loading="lazy" />
          <div className="pilha">
            <h2>Para empresas</h2>
            <p className="lide">Três formas de trabalhar com a gente:</p>
            <ListaLinks
              itens={[
                { href: '/para-empresas/#cumbuca-conecta', texto: 'Cumbuca Conecta: pessoas preparadas para a sua vaga' },
                { href: '/para-empresas/#diversidade-no-topo', texto: 'Diversidade no Topo: carreira e liderança' },
                { href: '/para-empresas/#fala-cumbuca', texto: 'Fala, Cumbuca!: palestras para equipes' },
              ]}
            />
            <div className="acoes"><Botao href="/para-empresas/#contato">Fale sobre a sua empresa</Botao></div>
          </div>
        </div>
      </Secao>

      <Secao id="parceiras" titulo="Quem constrói com a gente">
        <div className="logos">
          {parceiras.map(({ href, logo, largura, altura, nome }) => (
            <Link key={href} href={href}>
              <img src={`/assets/img/${logo}.png`} width={largura} height={altura} alt={nome} loading="lazy" />
            </Link>
          ))}
        </div>
      </Secao>

      <Secao id="contato" tom="roxo">
        <div className="duas">
          <div className="pilha">
            <h2>Tem lugar para você na cumbuca</h2>
            <p className="lide">A comunidade conversa no GitHub Discussions. É o lugar para tirar dúvidas, trocar ideias e mostrar o que você fez. Para escrever lá, basta uma conta gratuita no GitHub.</p>
            <p>Para ser uma pessoa voluntária, não é necessário pertencer a um grupo sub-representado. Todas as pessoas são bem-vindas.</p>
            <div className="acoes"><Botao href={COMUNIDADE}>Entrar na conversa</Botao></div>
          </div>
          <div className="pilha">
            <h3>Prefere e-mail?</h3>
            <ListaLinks
              itens={[
                { href: emailSobre('Quero ser pessoa voluntária ou mentora'), texto: 'Quero ser pessoa voluntária ou mentora' },
                { href: emailSobre('Cursos e mentorias'), texto: 'Quero saber sobre cursos e mentorias' },
                { href: '/para-empresas/#contato', texto: 'Quero propor uma parceria' },
              ]}
            />
            <EmailDireto />
          </div>
        </div>
      </Secao>

      <Secao titulo="Ajude a manter a Cumbuca" lide="Seu apoio mantém os projetos, os conteúdos e os programas. Dá para doar qualquer valor por Pix ou apoiar pelo Catarse e pelo GitHub Sponsors.">
        <div className="acoes"><Botao href="/apoie/">Veja como apoiar</Botao></div>
      </Secao>
    </>
  );
}
