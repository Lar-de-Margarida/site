

//
//    O Sistema de Modo Escuro
//

// funções auxiliares para alternar o modo escuro
function enableDarkMode() {
  document.body.classList.add('dark-mode');
  localStorage.setItem('theme', 'dark');
}
function disableDarkMode() {
  document.body.classList.remove('dark-mode');
  localStorage.setItem('theme', 'light');
}

// determina as preferências de modo escuro de um novo usuário
function detectColourScheme() {
  // usa o tema claro por padrão
  let theme = 'light';

  // Verifica o `localStorage` em busca de uma variável 'theme' salva.
  // Se ela existir, significa que o usuário já visitou o site anteriormente;
  //  portanto, aplica as configurações de tema correspondentes.
  if (localStorage.getItem('theme')) {
    theme = localStorage.getItem('theme');
  }
  // Se não estiver lá, verifique se o próprio usuário definiu preferências de modo escuro no navegador.
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme = 'dark';
  }

  // Se nenhuma preferência estiver definida, o padrão "claro" será utilizado. Aplique conforme apropriado.
  theme === 'dark' ? enableDarkMode() : disableDarkMode();
}

// executa ao carregar página
detectColourScheme();

// adiciona um event listener para o botão de alternância do modo escuro
document.getElementById('dark-mode-toggle').addEventListener('click', () => {
  // ao clicar, verifica o localstorage para o valor do modo escuro e aplica o oposto do que está salvo
  localStorage.getItem('theme') === 'light' ? enableDarkMode() : disableDarkMode();
});
