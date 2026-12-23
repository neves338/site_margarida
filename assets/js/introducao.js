(() => {
  document.documentElement.classList.add("js-enabled");

  const progress = document.querySelector(
    ".reading-progress span"
  );

  const sections = document.querySelectorAll(
    "[data-reading-section]"
  );

  const links = document.querySelectorAll(
    ".index-link"
  );

  // Barra de progresso da leitura.
  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const amount =
      scrollable > 0
        ? window.scrollY / scrollable
        : 0;

    progress.style.transform = `scaleX(${amount})`;
  }

  window.addEventListener(
    "scroll",
    updateProgress,
    { passive: true }
  );

  updateProgress();


  // Animações ao entrar no campo de visão.
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach(section => {
    revealObserver.observe(section);
  });


  // Atualização automática do índice.
  const indexObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          links.forEach(link => {
            const active =
              link.getAttribute("href") === `#${id}`;

            link.classList.toggle("active", active);
          });
        }
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px"
    }
  );

  sections.forEach(section => {
    if (section.id) {
      indexObserver.observe(section);
    }
  });

})();