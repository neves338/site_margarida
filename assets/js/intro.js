const cover = document.querySelector('#book-cover');
const book = document.querySelector('#book');

if (cover && book) {
  let opening = false;

  cover.addEventListener('click', () => {
    if (opening) return;
    opening = true;
    cover.disabled = true;
    book.classList.add('open');

    // A animação acontece apenas nesta página. No fim, abre a introdução.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      window.location.href = 'introducao.html';
    }, reducedMotion ? 50 : 1150);
  });
}
