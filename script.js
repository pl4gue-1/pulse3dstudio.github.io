// Keep every section readable when JavaScript or observation is unavailable.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  });
  document.documentElement.classList.add('motion');
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
}

// The contact page demonstrates the confirmation without transmitting data.
const form = document.querySelector('#request');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#status').textContent = 'Спасибо, мы свяжемся с вами';
    form.reset();
  });
}
