// Mobile: the catalog shows 4 items; "Show More" reveals the rest.
const catalogListRef = document.querySelector('.js-catalog-list');
const showMoreBtn = document.querySelector('.js-catalog-more');

showMoreBtn &&
  catalogListRef &&
  showMoreBtn.addEventListener('click', () => {
    catalogListRef.classList.add('is-expanded');
    catalogListRef
      .querySelectorAll('[data-reveal]')
      .forEach(item => item.classList.add('is-visible'));
  });
