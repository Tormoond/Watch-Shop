// Opens / closes the mobile menu.
// Classes used: 'js-open-btn' (header button), 'js-close-btn' (menu button),
// 'js-mobile-menu' (menu panel), 'is-open' (open state, see header.css).
// While open, page scroll is locked; Escape or a click outside closes it.

const openMenuBtn = document.querySelector('.js-open-btn');
const mobileMenuRef = document.querySelector('.js-mobile-menu');
const closeMenuBtn = document.querySelector('.js-close-btn');

export const closeMobileMenu = () => {
  if (!mobileMenuRef) return;
  mobileMenuRef.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  openMenuBtn && openMenuBtn.setAttribute('aria-expanded', 'false');
};

const openMobileMenu = () => {
  mobileMenuRef.classList.add('is-open');
  document.body.classList.add('menu-open');
  openMenuBtn && openMenuBtn.setAttribute('aria-expanded', 'true');
};

if (mobileMenuRef) {
  openMenuBtn && openMenuBtn.addEventListener('click', openMobileMenu);
  closeMenuBtn && closeMenuBtn.addEventListener('click', closeMobileMenu);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  document.addEventListener('click', event => {
    if (!mobileMenuRef.classList.contains('is-open')) return;
    if (mobileMenuRef.contains(event.target)) return;
    if (openMenuBtn && openMenuBtn.contains(event.target)) return;
    closeMobileMenu();
  });

  // the menu is hidden on desktop: reset state if the window grows
  window.matchMedia('(min-width: 1280px)').addEventListener('change', event => {
    if (event.matches) closeMobileMenu();
  });
}
