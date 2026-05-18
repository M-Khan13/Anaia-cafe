/* ============================================================
   Anaia Cafe — Spec build JS
   ============================================================ */

// reveal on scroll
const revealEls = document.querySelectorAll(
  '.hero__text, .hero__visual, .hero__quote, .story__title, .story__grid, .menu__title, .dish, .paywall__inner, .visit__info, .visit__map'
);
revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// smooth scroll with sticky nav offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
