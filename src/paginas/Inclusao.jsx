import { Botao, Link } from '../componentes/Link.jsx';
import { Midia } from '../componentes/Midia.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { emailSobre } from '../dados.js';

const ofertas = [
  {
    id: 'cursos',
    titulo: 'Cursos gratuitos',
    texto: 'A parceria com plataformas como a LINUXtips abre cursos pagos, de graça, para pessoas de grupos sub-representados. A seleção é pensada para quem está mudando de área ou quer crescer nela.',
    assunto: 'Cursos gratuitos do Núcleo Inclusão',
    botao: 'Perguntar sobre os cursos',
    link: { href: '/educacao/#parcerias', texto: 'Conheça a LINUXtips' },
  },
  {
    id: 'mentoria-tecnica',
    titulo: 'Mentorias técnicas',
    texto: 'Especialistas voluntários, com experiência no Brasil e no exterior, orientam seus estudos e revisam sua prática. É um espaço seguro para perguntar, errar e ganhar confiança.',
    assunto: 'Mentoria técnica',
    botao: 'Perguntar sobre a mentoria técnica',
  },
  {
    id: 'mentoria-carreira',
    titulo: 'Mentorias de carreira',
    texto: 'Voluntários com experiência em RH e gestão de talentos ajudam você a traçar um caminho, planejar a transição e identificar oportunidades. Também dão feedback e tiram dúvidas.',
    assunto: 'Mentoria de carreira',
    botao: 'Perguntar sobre a mentoria de carreira',
  },
];

export function Inclusao() {
  return (
    <>
      <Abertura
        titulo="Núcleo Inclusão"
        lide="Diversidade sem acesso não é inclusão. Por isso oferecemos mentoria e acesso gratuito a cursos pagos para pessoas de grupos sub-representados na tecnologia."
        visual={<img src="/assets/img/inclusao.png" width="640" height="640" alt="Mãos sobrepostas, em sinal de união." />}
      >
        <Botao href="#cursos">Ver cursos e mentorias</Botao>
      </Abertura>

      <Secao
        titulo="O que oferecemos"
        lide="Para nós, inclusão envolve entrar na área, permanecer, crescer e se sentir parte dela. Nossa metodologia é inspirada no open source: valoriza a colaboração, o aprendizado contínuo e recursos criados pela própria comunidade."
      >
        <div>
          {ofertas.map(({ id, titulo, texto, assunto, botao, link }) => (
            <Midia key={id} id={id} imagem={<img src={`/assets/img/${id}.png`} width="560" height="560" alt="" loading="lazy" />}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
              <div className="acoes">
                <Botao href={emailSobre(assunto)}>{botao}</Botao>
                {link && <p className="links"><Link href={link.href}>{link.texto}</Link></p>}
              </div>
            </Midia>
          ))}
        </div>
      </Secao>

      <Secao
        tom="lilas"
        titulo="O time do núcleo"
        lide="Pessoas voluntárias planejam as mentorias, desenvolvem os programas e articulam as parcerias. O time está aberto a qualquer pessoa que queira ajudar."
      >
        <div className="acoes">
          <Botao href="/#contato">Quero participar</Botao>
          <p className="links"><Link href="/para-empresas/#contato">Propor uma parceria</Link></p>
        </div>
      </Secao>
    </>
  );
}
