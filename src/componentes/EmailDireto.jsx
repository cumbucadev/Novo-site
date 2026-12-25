import { EMAIL } from '../dados.js';
import { Copiar } from './Copiar.jsx';

export function EmailDireto() {
  return (
    <>
      <p>Se o e-mail não abrir, escreva para <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      <Copiar texto={EMAIL}>Copiar endereço</Copiar>
    </>
  );
}
