import { IconCheck, IconCopy } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const avisos = { ok: 'Copiado.', erro: 'Não foi possível copiar. Selecione o texto e copie.' };

export function Copiar({ texto, children }) {
  // Sem área de transferência (ou sem JavaScript) o botão não aparece.
  const [disponivel, setDisponivel] = useState(false);
  const [situacao, setSituacao] = useState();
  useEffect(() => setDisponivel(Boolean(navigator.clipboard)), []);

  const copiar = () => navigator.clipboard.writeText(texto).then(() => setSituacao('ok'), () => setSituacao('erro'));
  const Icone = situacao === 'ok' ? IconCheck : IconCopy;

  return (
    <div className="acoes" hidden={!disponivel}>
      <button className="btn vazado" type="button" onClick={copiar}>
        <Icone size={16} stroke={2} aria-hidden="true" />
        {children}
      </button>
      <span role="status">{avisos[situacao]}</span>
    </div>
  );
}
