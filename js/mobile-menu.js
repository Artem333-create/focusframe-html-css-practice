const mobileMenu = document.querySelector('#mobile-menu');
const menuOpenButton = document.querySelector('.menu-toggle');
const menuCloseButton = document.querySelector('.mobile-menu-close');

const menuLinks = [...document.querySelectorAll('.mobile-menu-link')];

const pageSections = [
  ...document.querySelectorAll('body > header, body > main, body > footer'),
];

let previousActiveElement;
let previousBodyOverflow;
let previousInertStates = [];

menuLinks[0].classList.add('is-active');

function markActiveMenuLink(activeLink) {
  menuLinks.forEach(link => {
    const isActive = link === activeLink;

    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// Відкриття меню
function openMobileMenu() {
  if (!mobileMenu.hidden) return;

  previousActiveElement = document.activeElement;
  previousBodyOverflow = document.body.style.overflow;
  previousInertStates = pageSections.map(section => section.inert);

  mobileMenu.hidden = false;
  menuOpenButton.setAttribute('aria-expanded', 'true');

  document.body.style.overflow = 'hidden';

  pageSections.forEach(section => {
    section.inert = true;
  });

  const currentLink = menuLinks.find(link => link.hash === location.hash);

  if (currentLink) {
    markActiveMenuLink(currentLink);
  }

  menuCloseButton.focus();
}

// Закриття меню
function closeMobileMenu(restoreFocus = true) {
  if (mobileMenu.hidden) return;

  mobileMenu.hidden = true;
  menuOpenButton.setAttribute('aria-expanded', 'false');

  document.body.style.overflow = previousBodyOverflow;

  pageSections.forEach((section, index) => {
    section.inert = previousInertStates[index];
  });

  if (restoreFocus && previousActiveElement instanceof HTMLElement) {
    previousActiveElement.focus({ preventScroll: true });
  }
}

menuOpenButton.addEventListener('click', openMobileMenu);

menuCloseButton.addEventListener('click', () => {
  closeMobileMenu();
});

// Закриття натисканням на затемнення
mobileMenu.addEventListener('click', event => {
  if (event.target === mobileMenu) {
    closeMobileMenu();
  }
});

// Перехід до секції та закриття меню
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    markActiveMenuLink(link);
    closeMobileMenu(false);
  });
});

// Керування клавіатурою
document.addEventListener('keydown', event => {
  if (mobileMenu.hidden) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeMobileMenu();
    return;
  }

  if (event.key !== 'Tab') return;

  const firstElement = menuCloseButton;
  const lastElement = menuLinks[menuLinks.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
});
