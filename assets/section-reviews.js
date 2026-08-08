document.addEventListener('DOMContentLoaded', () => {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const pauseMarquee = (rail) => {
    if (rail) {
      rail.classList.add('is-paused');
    }
  };

  const resumeMarquee = (rail) => {
    if (rail) {
      rail.classList.remove('is-paused');
    }
  };

  document.querySelectorAll('[data-reviews-section]').forEach((section) => {
    const rail = section.querySelector('[data-reviews-rail]');

    if (!rail) {
      return;
    }

    if (reducedMotionQuery.matches) {
      rail.classList.add('is-paused');
      return;
    }

    rail.addEventListener('mouseenter', () => pauseMarquee(rail));
    rail.addEventListener('mouseleave', () => resumeMarquee(rail));
    rail.addEventListener('focusin', () => pauseMarquee(rail));
    rail.addEventListener('focusout', () => resumeMarquee(rail));
  });

  reducedMotionQuery.addEventListener('change', (event) => {
    document.querySelectorAll('[data-reviews-section]').forEach((section) => {
      const rail = section.querySelector('[data-reviews-rail]');
      if (!rail) return;

      if (event.matches) {
        rail.classList.add('is-paused');
      } else {
        rail.classList.remove('is-paused');
      }
    });
  });
});
