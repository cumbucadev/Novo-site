// Botões que copiam o texto do elemento indicado em data-copiar (Pix e e-mail).
if (navigator.clipboard) {
  for (const botao of document.querySelectorAll('[data-copiar]')) {
    botao.hidden = false;
    botao.addEventListener('click', async () => {
      const aviso = botao.parentElement.querySelector('[role=status]');
      try {
        await navigator.clipboard.writeText(document.getElementById(botao.dataset.copiar).textContent);
        aviso.textContent = 'Copiado.';
      } catch {
        aviso.textContent = 'Não foi possível copiar. Selecione o texto e copie.';
      }
    });
  }
}
