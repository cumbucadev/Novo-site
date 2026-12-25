import { IconBrandGithub, IconBrandLinkedin, IconWorld } from '@tabler/icons-react';
import { Botao, Link } from '../componentes/Link.jsx';
import { Regra, Regras } from '../componentes/Regras.jsx';
import { Abertura, Secao } from '../componentes/Secao.jsx';
import { GITHUB_ESSENTIALS } from '../dados.js';

const pilares = [
  { termo: 'Educação', texto: 'Uma poderosa ferramenta de transformação social, capaz de empoderar indivíduos e promover a igualdade no mercado de tecnologia.' },
  { termo: 'Tecnologia', texto: 'Com ela, tornamos o conhecimento e as oportunidades acessíveis e criamos um ambiente inclusivo para todas as pessoas.' },
  { termo: 'Grupos minoritários', texto: 'Oferecemos oportunidades e recursos para que prosperem na TI, promovendo representatividade e formando líderes no setor.' },
  { termo: 'Código aberto', texto: 'Traz transparência, acessibilidade e colaboração. Com ele, compartilhamos conhecimento, fortalecemos a comunidade e impulsionamos a inovação.' },
];

const valores = [
  { termo: 'Aprendizado', texto: 'Educação e desenvolvimento de habilidades para quebrar barreiras de acesso ao mercado de TI.' },
  { termo: 'Código aberto', texto: 'Transparência, acessibilidade e compartilhamento de conhecimento.' },
  { termo: 'Colaboração', texto: 'Cooperação e trabalho em equipe para desenvolver projetos open source e promover inclusão.' },
  { termo: 'Comunidade', texto: 'Uma comunidade engajada, que oferece suporte contínuo e oportunidades de colaboração.' },
  { termo: 'Compartilhamento', texto: 'Conhecimento e experiência circulando dentro da comunidade e no mercado de TI.' },
  { termo: 'Empoderamento de minorias', texto: 'Capacitação de grupos sociais minoritários, com compromisso com a diversidade e a inclusão.' },
  { termo: 'Minorias no topo', texto: 'Além de oferecer oportunidades, criar líderes e referências dentro das comunidades minoritárias.' },
  { termo: 'Não reinventar a roda', texto: 'Eficiência e colaboração, com o uso de soluções e recursos que já existem.' },
  { termo: 'Oportunidade', texto: 'Caminhos de carreira para pessoas de grupos minoritários que enfrentam dificuldades para entrar em TI.' },
];

const time = [
  {
    id: 'bruna', altura: 400, nome: 'Bruna Ferreira', papel: 'Criadora de Conteúdo', pronomes: 'Ela/Dela',
    github: 'https://github.com/bugelseif', linkedin: 'https://www.linkedin.com/in/bugelseif/', site: 'https://bugelseif.github.io/website/',
  },
  {
    id: 'camila', altura: 400, nome: 'Camila Maia', papel: 'Cofundadora, Consultora Educacional e Técnica', pronomes: 'Ela/Dela',
    github: 'https://github.com/camilamaia', linkedin: 'https://www.linkedin.com/in/cmaiacd/', site: 'https://camilamaia.com/',
  },
  {
    id: 'dina', largura: 360, altura: 360, nome: 'Dina Nogueira', papel: 'Líder da Comunidade de Código Aberto', pronomes: 'Ela/Dela',
    github: 'https://github.com/dinalivia', linkedin: 'https://www.linkedin.com/in/dinalivia/',
    projeto: { href: 'https://github.com/brazilian-utils/brutils-python', texto: 'brutils-python' },
  },
  {
    id: 'lais', altura: 400, nome: 'Laís Domiciano', papel: 'Aprendiz e Contribuidora', pronomes: 'Ela/Dela',
    github: 'https://github.com/laistdomiciano', linkedin: 'https://www.linkedin.com/in/lais-trevizan-domiciano/', site: 'https://laistdomiciano.github.io/portfolio/',
  },
  {
    id: 'maite', altura: 711, nome: 'Maitê Capistrano Refosco', papel: 'Pessoa Iniciante Contribuidora', pronomes: 'Ela/Dela',
    github: 'https://github.com/maitecr', linkedin: 'https://www.linkedin.com/in/maicapref/',
    projeto: { href: 'https://github.com/DesignLiquido/liquido', texto: 'Liquido' },
  },
  {
    id: 'maria', altura: 400, nome: 'Maria Antônia Maia', papel: 'Cofundadora e Aprendiz', pronomes: 'Ela/Dela',
    github: 'https://github.com/antoniamaia', linkedin: 'https://www.linkedin.com/in/antoniamaia/',
  },
  {
    id: 'marina', altura: 533, nome: 'Marina Caponera', papel: 'Coordenação de Design e Conteúdo Visual', pronomes: 'Ela/Dela',
    github: 'https://github.com/mcaponera', linkedin: 'https://www.linkedin.com/in/marina-caponera/',
  },
  {
    id: 'melissa', altura: 711, nome: 'Melissa Weber Mendonça', papel: 'Mentora e Consultora de Projetos', pronomes: 'Ela/Dela',
    github: 'https://github.com/melissawm', linkedin: 'https://www.linkedin.com/in/axequalsb/', site: 'https://melissawm.github.io/',
  },
  {
    id: 'rafaela', altura: 400, nome: 'Rafaela Galembeck', papel: 'Gestora de Conexões e Oportunidades', pronomes: 'Ela/Dela',
    linkedin: 'https://www.linkedin.com/in/rafaelagalembeck/',
  },
];

const redes = [
  { chave: 'github', rede: 'GitHub', Icone: IconBrandGithub },
  { chave: 'linkedin', rede: 'LinkedIn', Icone: IconBrandLinkedin },
  { chave: 'site', rede: 'Site', Icone: IconWorld },
];

export function Sobre() {
  return (
    <>
      <Abertura
        titulo="Duas primas, uma cumbuca"
        lide="Camila mentorava Maria Antônia quando as duas decidiram ajudar mais pessoas a conseguir a primeira oportunidade em TI, com educação e código aberto."
        visual={<img className="foto" src="/assets/img/primas.jpg" width="550" height="363" alt="Foto de infância: as duas primas, ainda crianças, embaixo de uma árvore no quintal." />}
      >
        <Botao href="#time">Conheça o time</Botao>
      </Abertura>

      <Secao titulo="Quem começou">
        <div className="duas">
          <p><strong>Camila Maia</strong> é engenheira de software com 15 anos de experiência em developer experience, criação de ferramentas e automação de workflows. É uma das 26 desenvolvedoras reconhecidas pelo GitHub como Mantenedora de Código Aberto no Brasil e foi a primeira pessoa aceita no GitHub Sponsors no país.</p>
          <p><strong>Maria Antônia Maia</strong> é aprendiz na área de TI. Ela conhece de perto as dificuldades de quem está começando e usa esse olhar para apoiar outras pessoas nos primeiros passos.</p>
        </div>
      </Secao>

      <Secao titulo="Como chegamos até aqui">
        <Regras>
          <Regra termo="O open source como resposta">Durante a mentoria, Maria Antônia estudava muito e não encontrava uma oportunidade real em TI. Camila usou o open source para mostrar que o conhecimento dela tinha valor prático no mercado. As duas decidiram ajudar outras pessoas na mesma situação.</Regra>
          <Regra termo="Python Brasil, outubro de 2023">Apresentamos a ideia ao mundo e a resposta superou as expectativas. O projeto, planejado para durar no máximo seis meses, ganhou força para continuar.</Regra>
          <Regra termo="Hoje">Pessoas voluntárias tocam os três núcleos, e o curso <Link href={GITHUB_ESSENTIALS}>GitHub Essentials</Link>, com Camila e Maria Antônia, está no ar na LINUXtips.</Regra>
        </Regras>
      </Secao>

      <Secao tom="lilas">
        <div className="duas centro">
          <div className="pilha">
            <h2>Por que Cumbuca Dev?</h2>
            <p>Queríamos um nome autenticamente brasileiro, que transmitisse a ideia de comunidade e colaboração.</p>
            <p><strong>Cumbuca</strong> é um vaso feito de cabaça, usado para guardar água, líquidos ou alimentos. Um símbolo de compartilhamento que combina com a missão de promover um ambiente colaborativo e inclusivo.</p>
            <p><strong>Dev</strong> representa o desenvolvimento, e o papel que temos no apoio e na capacitação de novos talentos em TI.</p>
          </div>
          <img className="ilustracao" src="/assets/logo-light-transparent.svg" width="360" height="360" alt="Logo da Cumbuca Dev, inspirado em um coco visto de cima." loading="lazy" />
        </div>
      </Secao>

      <Secao tom="roxo" titulo="Missão e visão" lide="Nossa missão é promover a diversidade e a igualdade na área de TI, empoderando grupos minoritários através da educação.">
        <p>Nossa visão é um mundo onde a representatividade e a equidade sejam a norma na Tecnologia da Informação. Imaginamos um cenário em que grupos minoritários não apenas ingressem no mercado, mas também se tornem líderes e referências no setor, em um ambiente onde a diversidade é celebrada e a colaboração é o padrão.</p>
      </Secao>

      <Secao titulo="Nossos pilares">
        <Regras>
          {pilares.map(({ termo, texto }) => <Regra key={termo} termo={termo}>{texto}</Regra>)}
        </Regras>
      </Secao>

      <Secao tom="lilas" titulo="Nossos valores">
        <Regras variante="colunas">
          {valores.map(({ termo, texto }) => <Regra key={termo} termo={termo}>{texto}</Regra>)}
        </Regras>
      </Secao>

      <Secao id="time" titulo="Conheça o nosso time">
        <p>O Núcleo Fundação é formado por pessoas de grupos sub-representados, voluntárias ou não, que garantem o funcionamento, a continuidade e a coerência de tudo o que fazemos. É onde nascem as ideias, decisões e iniciativas da Cumbuca.</p>
        <ul className="time">
          {time.map(({ id, largura = 400, altura, nome, papel, pronomes, projeto, ...links }) => (
            <li key={id} id={id}>
              <img src={`/assets/img/${id}.jpg`} width={largura} height={altura} alt={`Foto de ${nome}`} loading="lazy" />
              <h3>{nome}</h3>
              <p>{papel}<br />{pronomes}</p>
              <p className="links">
                {redes.map(({ chave, rede, Icone }) => links[chave] && (
                  <Link key={chave} href={links[chave]} icone={false} aria-label={`${rede} de ${nome} (abre em nova aba)`}>
                    <Icone size={20} stroke={2} aria-hidden="true" />
                  </Link>
                ))}
                {projeto && (
                  <Link href={projeto.href} icone={false}>
                    <IconBrandGithub size={20} stroke={2} aria-hidden="true" />
                    {projeto.texto}
                  </Link>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao tom="roxo" titulo="Faça parte da nossa história" lide="Você pode entrar na conversa, contribuir com um projeto ou ajudar a pagar as contas.">
        <div className="acoes">
          <Botao href="/#contato">Participe da comunidade</Botao>
          <Botao vazado href="/apoie/">Apoie com uma doação</Botao>
        </div>
      </Secao>
    </>
  );
}
