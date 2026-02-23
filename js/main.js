const slides = Array.from(document.querySelectorAll('.hero-slide'));
let activeSlide = 0;

function runHeroSlides() {
  if (slides.length < 2) return;
  setInterval(() => {
    slides[activeSlide].classList.remove('active');
    activeSlide = (activeSlide + 1) % slides.length;
    slides[activeSlide].classList.add('active');
  }, 5500);
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initFormEcho() {
  const form = document.querySelector('[data-export-form]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const notice = form.querySelector('[data-notice]');
    if (notice) {
      notice.textContent = 'Your export inquiry has been received. Our team will respond within 24 hours.';
    }
    form.reset();
  });
}

runHeroSlides();
initReveal();
initFormEcho();
