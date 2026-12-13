// 1. Adds a shadow to the fixed header once the page is scrolled.
// 2. Highlights the menu item of the section currently in view (scroll-spy).
const headerBoxRef = document.querySelector('.header-box');
const navLinkRefs = document.querySelectorAll(
  '.nav-list .item, .menu-nav-list .item'
);

const sectionIds = [
  ...new Set([...navLinkRefs].map(link => link.getAttribute('href').slice(1))),
];
const sectionRefs = sectionIds
  .map(id => document.getElementById(id))
  .filter(Boolean);

const setCurrent = id => {
  navLinkRefs.forEach(link => {
    const isCurrent = link.getAttribute('href') === `#${id}`;
    link.closest('li').classList.toggle('current', isCurrent);
  });
};

let ticking = false;

const onScroll = () => {
  const scrollY = window.scrollY;
  headerBoxRef && headerBoxRef.classList.toggle('is-scrolled', scrollY > 8);

  // the section whose top passed 35% of the viewport is the active one
  const marker = scrollY + window.innerHeight * 0.35;
  let currentId = sectionIds[0];

  sectionRefs.forEach(section => {
    if (section.id === 'id-home') return;
    const top = section.getBoundingClientRect().top + scrollY;
    if (top <= marker) currentId = section.id;
  });

  const atBottom =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) currentId = sectionIds[sectionIds.length - 1];

  setCurrent(currentId);
  ticking = false;
};

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true }
);

onScroll();
