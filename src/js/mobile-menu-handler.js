import { onScrollToElement } from './scroll';
import { closeMobileMenu } from './open-close-mobile-menu';

const mobileNavRef = document.querySelector('.menu-nav-list');

mobileNavRef &&
  mobileNavRef.addEventListener('click', event => {
    const item = event.target.closest('a');
    if (!item) return;
    event.preventDefault();
    const targetId = item.getAttribute('href').substring(1);
    closeMobileMenu();
    onScrollToElement(targetId);
  });
