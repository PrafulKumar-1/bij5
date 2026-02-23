const productSlides = Array.from(document.querySelectorAll('.product-slide'));
let current = 0;

if (productSlides.length > 1) {
  setInterval(() => {
    productSlides[current].classList.remove('active');
    current = (current + 1) % productSlides.length;
    productSlides[current].classList.add('active');
  }, 6000);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));

const inquiryForm = document.querySelector('[data-bulk-form]');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = inquiryForm.querySelector('[data-form-message]');
    if (message) {
      message.textContent = 'Bulk inquiry received. Export desk will contact you shortly.';
    }
    inquiryForm.reset();
  });
}
