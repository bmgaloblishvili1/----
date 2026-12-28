// მენიუში გამოყოფს სექციას, რომელსაც ამჟამად კითხულობენ
const links = document.querySelectorAll('nav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link => {
      link.classList.toggle('active', link.hash === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('section, footer').forEach(el => observer.observe(el));
