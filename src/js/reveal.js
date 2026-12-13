// Fades elements marked with [data-reveal] in as they scroll into view.
// Siblings that appear together get a small stagger.
const revealItems = document.querySelectorAll('[data-reveal]');

const showAll = () =>
  revealItems.forEach(item => item.classList.add('is-visible'));

if (!('IntersectionObserver' in window)) {
  showAll();
} else {
  const observer = new IntersectionObserver(
    entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      visible.forEach((entry, index) => {
        const item = entry.target;
        if (!item.style.getPropertyValue('--reveal-delay')) {
          item.style.setProperty('--reveal-delay', `${index * 90}ms`);
        }
        item.classList.add('is-visible');
        observer.unobserve(item);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach(item => observer.observe(item));
}
