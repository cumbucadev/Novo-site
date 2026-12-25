import { EmailDireto } from '../componentes/EmailDireto.jsx';
import { Botao } from '../componentes/Link.jsx';
import { ListaLinks } from '../componentes/ListaLinks.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { emailSobre } from '../dados.js';

const assuntos = [
  { href: emailSobre('Empresa: Cumbuca Conecta'), texto: 'Cumbuca Conecta' },
  { href: emailSobre('Empresa: Diversidade no Topo'), texto: 'Programa Diversidade no Topo' },
  { href: emailSobre('Empresa: Fala, Cumbuca!'), texto: 'Fala, Cumbuca!' },
  { href: emailSobre('Empresa: parceria ou patrocínio'), texto: 'Parceria ou patrocínio' },
  { href: emailSobre('Empresa: contato pelo site'), texto: 'Outro assunto' },
];

export const ParaEmpresas = () => (
  <>
    <Abertura
      titulo="Mais diversidade no seu time"
      lide="Preparamos pessoas para as suas vagas, apoiamos a carreira de quem já está na empresa e levamos palestras para as equipes."
      visual={<img src="/assets/img/conecta.png" width="356" height="356" alt="Peças de quebra-cabeça se encaixando." />}
    >
      <Botao href="#contato">Fale sobre a sua empresa</Botao>
    </Abertura>

    <Secao id="cumbuca-conecta">
      <div className="duas">
        <div className="pilha">
          <h2>Cumbuca Conecta</h2>
          <p className="lide">Você envia uma vaga e nós preparamos pessoas da comunidade para ela.</p>
        </div>
        <Regras variante="simples">
          <Regra termo="Divulgação">Anunciamos a oportunidade na nossa comunidade.</Regra>
          <Regra termo="Preparação">Formamos um grupo de estudos e orientamos as pessoas candidatas com recursos personalizados para a vaga.</Regra>
          <Regra termo="Recrutamento">Retornamos com uma lista de pessoas preparadas para a oportunidade.</Regra>
        </Regras>
      </div>
    </Secao>

    <Secao
      id="diversidade-no-topo"
      tom="lilas"
      titulo="Programa Diversidade no Topo"
      lide="Um programa de carreira para pessoas de grupos sub-representados que já trabalham na sua empresa, com foco em promoção, liderança e funções técnicas de alto nível."
    >
      <Regras>
        <Regra termo="Capacitação profissional">Treinamentos e workshops personalizados, com estratégias para conquistar promoções.</Regra>
        <Regra termo="Mentoria e orientação">Suporte contínuo para desenvolver planos de carreira e enfrentar desafios no ambiente de trabalho.</Regra>
        <Regra termo="Ambientes inclusivos">Políticas e ações para que todas as pessoas tenham oportunidades iguais e se sintam valorizadas.</Regra>
        <Regra termo="Treinamentos e sensibilização">Sessões educativas sobre a importância da diversidade e como integrá-la às práticas da empresa.</Regra>
      </Regras>
    </Secao>

    <Secao id="fala-cumbuca" tom="roxo">
      <div className="duas centro">
        <div className="pilha">
          <h2>Fala, Cumbuca!</h2>
          <p className="lide">Palestras adaptadas aos interesses do time, com espaço para perguntas e discussão.</p>
          <Regras variante="simples">
            <Regra termo="Tecnologia">Developer experience, devtools e Python, com experiências práticas.</Regra>
            <Regra termo="Carreira">Crescimento profissional e gestão de carreira.</Regra>
            <Regra termo="Diversidade e inclusão">Práticas eficazes para um ambiente acolhedor.</Regra>
          </Regras>
        </div>
        <img src="/assets/img/palestra.jpg" width="1100" height="733" alt="Camila Maia palestrando no palco da Python Brasil 2023." loading="lazy" />
      </div>
    </Secao>

    <Secao id="contato">
      <div className="duas">
        <div className="pilha">
          <h2>Fale com a gente</h2>
          <p className="lide">Escolha o assunto e conte o que sua empresa precisa.</p>
          <p>Sua empresa ou organização também pode ser parceira e abrir cursos, vagas e projetos para a nossa comunidade.</p>
          <EmailDireto />
        </div>
        <ListaLinks itens={assuntos} />
      </div>
    </Secao>
  </>
);
