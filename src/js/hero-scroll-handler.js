import { onScrollToElement } from './scroll';

// "Scroll down" moves the visitor to the next section (About Us)
const scrollDownBtn = document.querySelector('.js-hero-scroll');
scrollDownBtn &&
  scrollDownBtn.addEventListener('click', () => onScrollToElement('id-about'));
