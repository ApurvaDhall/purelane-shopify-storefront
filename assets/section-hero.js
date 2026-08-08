document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('[data-hero-section]');

  sections.forEach((section) => {
    const rotator = section.querySelector('[data-hero-rotator]');
    if (!rotator) return;

    const cards = Array.from(rotator.querySelectorAll('[data-hero-card]'));
    if (cards.length < 2) return;

    let activeIndex = 0;
    const prevButton = rotator.querySelector('[data-hero-previous]');
    const nextButton = rotator.querySelector('[data-hero-next]');

    const updateCards = () => {
      cards.forEach((card, index) => {
        card.classList.toggle('is-active', index === activeIndex);
      });
    };

    const showNext = () => {
      activeIndex = (activeIndex + 1) % cards.length;
      updateCards();
    };

    const showPrev = () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      updateCards();
    };

    prevButton?.addEventListener('click', showPrev);
    nextButton?.addEventListener('click', showNext);

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduceMotionQuery.matches) {
      window.setInterval(showNext, 5000);
    }
  });
});
