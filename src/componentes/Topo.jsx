import { IconMenu2, IconX } from '@tabler/icons-react';
import { useState } from 'react';
import { menu } from '../dados.js';
import { Botao, Link } from './Link.jsx';

export function Topo({ atual }) {
  const [aberto, setAberto] = useState(false);
  const Icone = aberto ? IconX : IconMenu2;
  return (
    <header className="topo">
      <a className="marca" href="/">
        <img src="/assets/logo-light-transparent.svg" width="48" height="48" alt="" />
        <span>Cumbuca Dev</span>
      </a>
      <button className="abre-menu" popoverTarget="menu" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}>
        <Icone size={24} stroke={2} aria-hidden="true" />
      </button>
      <nav className="menu" id="menu" popover="auto" aria-label="Principal" onToggle={(e) => setAberto(e.newState === 'open')}>
        {menu.map(({ href, texto }) => (
          <Link key={href} href={href} aria-current={href === atual ? 'page' : undefined}>{texto}</Link>
        ))}
        <Botao href="/#comece" onClick={() => document.getElementById('menu').hidePopover()}>Comece de graça</Botao>
      </nav>
    </header>
  );
}
