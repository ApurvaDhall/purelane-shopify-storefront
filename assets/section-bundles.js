document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-bundles-section]').forEach((section) => {
    section.querySelectorAll('[data-bundles-card]').forEach((card) => {
      const toggle = card.querySelector('[data-bundles-toggle]');
      if (!toggle) return;

      const setExpanded = (expanded) => {
        card.classList.toggle('is-expanded', expanded);
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        toggle.querySelector('span').textContent = expanded ? 'Hide included items' : 'View included items';
      };

      card.addEventListener('mouseenter', () => setExpanded(true));
      card.addEventListener('focusin', () => setExpanded(true));
      card.addEventListener('mouseleave', () => {
        if (!card.matches(':focus-within')) {
          setExpanded(false);
        }
      });

      toggle.addEventListener('click', (event) => {
        event.preventDefault();
        setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
      });

      card.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          setExpanded(false);
          toggle.focus();
        }
      });
    });
  });
});
