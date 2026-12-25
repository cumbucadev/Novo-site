import { useId } from 'react';

const tigela = 'M4 4h56a28 28 0 0 1-56 0z';

// A cumbuca enche a cada etapa: cheio vai de 1 a 3.
export function Nivel({ cheio }) {
  const id = useId();
  return (
    <svg className="nivel" viewBox="0 0 64 36" width="64" height="36" aria-hidden="true">
      <clipPath id={id}><path d={tigela} /></clipPath>
      <path d={`M0 ${[25, 15, 4][cheio - 1]}h64v32H0z`} fill="currentColor" clipPath={`url(#${id})`} />
      <path d={tigela} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
