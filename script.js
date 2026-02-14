const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-menu');
const menuLinks = document.querySelectorAll('#site-menu a');
const faqQuestions = document.querySelectorAll('.faq-question');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('is-open', !expanded);
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

faqQuestions.forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    if (!item) return;

    const isOpen = item.classList.contains('is-open');
    button.setAttribute('aria-expanded', String(!isOpen));
    item.classList.toggle('is-open', !isOpen);
  });
});
