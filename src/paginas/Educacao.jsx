import { Botao, Link } from '../componentes/Link.jsx';
import { Midia } from '../componentes/Midia.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { GITHUB_ESSENTIALS, LIVRO } from '../dados.js';

export function Educacao() {
  return (
    <>
      <Abertura
        titulo="Núcleo Educação"
        lide="Curso, livro, repositórios para praticar, vídeos e blog. Tudo em português, para você aprender no seu ritmo e ensinar o que aprendeu."
        visual={<img src="/assets/img/educacao.png" width="640" height="640" alt="Duas pessoas montando juntas um quebra-cabeça gigante, uma delas em uma escada." />}
      >
        <Botao href="#cursos">Ver os cursos</Botao>
      </Abertura>

      <Secao tom="roxo">
        <div className="duas centro">
          <div className="pilha">
            <h2>Git e GitHub para Humanos</h2>
            <p className="lide">Livro gratuito e em português, escrito aos poucos e à vista de todo mundo. Explica Git e GitHub com analogias visuais, mesmo para quem não tem experiência em tecnologia.</p>
            <p>No caminho, você aprende as boas práticas para contribuir com projetos open source.</p>
            <div className="acoes">
              <Botao href={LIVRO}>Ler o livro</Botao>
              <Botao vazado href="/apoie/">Ajudar a financiar</Botao>
            </div>
          </div>
          <img className="ilustracao" src="/assets/img/livro.png" width="640" height="640" alt="Ilustração de um livro aberto." loading="lazy" />
        </div>
      </Secao>

      <Secao id="cursos" titulo="Cursos">
        <div>
          <Midia imagem={<img src="/assets/img/gh-essentials.png" width="500" height="500" alt="" loading="lazy" />}>
            <h3>GitHub Essentials</h3>
            <p className="situacao">Gratuito, já disponível</p>
            <p>Camila e Maria Antônia ensinam Git e GitHub do começo, em mais de 15 horas de aula na LINUXtips. Feito para quem já se perdeu entre commits, branches e conflitos.</p>
            <div className="acoes"><Botao href={GITHUB_ESSENTIALS}>Começar o curso</Botao></div>
          </Midia>
          <Midia imagem={<img src="/assets/img/descomplicando.png" width="500" height="500" alt="" loading="lazy" />}>
            <h3>Descomplicando GitHub</h3>
            <p className="situacao">Pago, em breve</p>
            <p>Curso avançado, também com a LINUXtips, para profissionais que querem dominar o GitHub Actions, entender CI/CD e automatizar o trabalho. Ainda sem data de lançamento.</p>
          </Midia>
        </div>
      </Secao>

      <Secao tom="lilas" titulo="Pratique sem medo de errar">
        <Regras>
          <Regra termo="GitCaos">
            <p>Um repositório para treinar Git e GitHub, com exemplos, desafios e documentação em português.</p>
            <p className="links"><Link href="https://github.com/cumbucadev/gitcaos">Abrir o GitCaos</Link></p>
          </Regra>
          <Regra termo="PRimeiro Fork">
            <p>Pratique o processo de fazer seu primeiro fork e abrir um pull request a partir dele. Baseado no <Link href="https://github.com/octocat/Spoon-Knife">Spoon-Knife</Link>, com conteúdo em português.</p>
            <p className="links"><Link href="https://github.com/cumbucadev/PRimeiro-fork">Abrir o PRimeiro Fork</Link></p>
          </Regra>
        </Regras>
      </Secao>

      <Secao titulo="Assista e leia">
        <div>
          <Midia imagem={<img src="/assets/img/canal.png" width="640" height="640" alt="" loading="lazy" />}>
            <h3>Canal da Cumbuca</h3>
            <p>Conteúdos técnicos e não técnicos, conversas com profissionais da área, acompanhamento de projetos e participações em eventos.</p>
            <div className="acoes"><Botao href="https://www.youtube.com/@CumbucaDev">Assistir no YouTube</Botao></div>
          </Midia>
          <Midia imagem={<img src="/assets/img/blog.png" width="640" height="640" alt="" loading="lazy" />}>
            <h3>Blog da Cumbuca</h3>
            <p>Textos sobre developer experience, open source, carreira, diversidade e inclusão. Qualquer pessoa pode contribuir com artigos, tutoriais, reflexões e histórias.</p>
            <div className="acoes">
              <Botao href="https://cumbuca.dev/blog/">Ler o blog</Botao>
              <Botao vazado href="https://github.com/cumbucadev/blog">Publicar um texto</Botao>
            </div>
          </Midia>
        </div>
      </Secao>

      <Secao id="parcerias" titulo="Parcerias na educação">
        <div>
          <Midia href="https://linuxtips.io/" imagem={<img src="/assets/img/p-linuxtips.png" width="400" height="225" alt="LINUXtips" loading="lazy" />}>
            <p>A LINUXtips é uma plataforma brasileira dedicada a tornar o aprendizado em tecnologia acessível, prático e inclusivo, com foco em Linux, DevOps, Cloud, Kubernetes e Docker.</p>
            <p>Também desenvolve projetos sociais, como iniciativas para mulheres (#ChamaAsMina), pessoas pretas (Projeto Ubuntu) e pessoas trans (#ChamaTrans), promove eventos técnicos e mantém um canal no YouTube com aulas, lives e entrevistas.</p>
            <p>Por meio da parceria, os cursos do Núcleo Educação passam a ser publicados na LINUXtips, e o Núcleo Inclusão oferece acesso gratuito a cursos da plataforma para pessoas de grupos sub-representados.</p>
          </Midia>
          <Midia href="https://ulivre.dev/" imagem={<img src="/assets/img/p-ubl.png" width="398" height="201" alt="Universidade Brasileira Livre" loading="lazy" />}>
            <p>A Universidade Brasileira Livre (UBL) é uma comunidade sem fins lucrativos, inspirada na <Link href="https://ossu.firebaseapp.com/#/">Open Source Society University</Link>, que organiza conteúdos online em português e amplia o acesso à educação de qualidade. Tudo é de livre acesso e mantido por voluntários.</p>
            <p>Os cursos do Núcleo Educação também passam a ser publicados na plataforma da UBL.</p>
          </Midia>
        </div>
        <p className="links"><Link href="/para-empresas/#contato">Propor uma parceria</Link></p>
      </Secao>

      <Secao
        tom="lilas"
        titulo="O time do núcleo"
        lide="Pessoas voluntárias criam conteúdos, fazem a curadoria de materiais e contribuem com os projetos de ensino. O time está aberto a qualquer pessoa que queira ajudar."
      >
        <div className="acoes">
          <Botao href="/#contato">Quero participar</Botao>
        </div>
      </Secao>
    </>
  );
}
