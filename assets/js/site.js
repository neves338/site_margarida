// Marca automaticamente a página atual na navegação.
const currentFile = window.location.pathname.split('/').pop() || 'introducao.html';

document.querySelectorAll('.site-nav a').forEach((link) => {
  const linkFile = link.getAttribute('href');
  if (linkFile === currentFile) {
    link.setAttribute('aria-current', 'page');
  }
});
