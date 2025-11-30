const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('primary-nav');

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
  navToggle.setAttribute('aria-expanded', !expanded);
  nav.classList.toggle('open');
});
