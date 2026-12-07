const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const phoneLayout = window.matchMedia('(max-width: 720px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
  navigation.hidden = phoneLayout.matches && !open;
}

function updateLayout() {
  menuButton.hidden = !phoneLayout.matches;
  setMenu(false);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && phoneLayout.matches) {
    setMenu(false);
    const section = document.querySelector(link.hash);
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

phoneLayout.addEventListener('change', updateLayout);
updateLayout();
