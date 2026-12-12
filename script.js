const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  const result = document.querySelector('#form-result');
  const originalLabel = button.innerHTML;
  button.disabled = true;
  button.textContent = 'Sending…';
  result.hidden = true;
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams(new FormData(contactForm)).toString()
    });
    if (!response.ok) throw new Error('Submission rejected');
    contactForm.reset();
    result.textContent = 'Thank you. Your inquiry has been submitted to RWBBP.';
    result.hidden = false;
  } catch {
    result.replaceChildren();
    result.append('Your inquiry could not be sent. Please try again, call (855) 428-2488, or email ');
    const link = document.createElement('a');
    link.href = 'mailto:terrance@rwbbp.com';
    link.textContent = 'terrance@rwbbp.com';
    result.append(link, '. Your entries have been kept.');
    result.hidden = false;
  } finally {
    button.disabled = false;
    button.innerHTML = originalLabel;
  }
});

// Product cards carry their context into the quote form.
document.querySelectorAll('[data-product]').forEach(card => card.addEventListener('click', () => {
  const product = document.querySelector('#product');
  product.value = card.dataset.product;
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.focus();
  }
});

const slider = document.querySelector('.vehicle-slider');
if (slider) {
  const slides = [...slider.querySelectorAll('.vehicle-slide')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = slider.querySelector('.carousel-toggle');
  let current = 0;
  let paused = reducedMotion.matches;
  let timer;
  let loading = false;
  async function rotate() {
    if (loading) return;
    loading = true;
    const next = (current + 1) % slides.length;
    const img = slides[next].querySelector('img');
    try {
      if (img.dataset.src) {
        if (img.dataset.srcset) img.srcset = img.dataset.srcset;
        img.src = img.dataset.src;
        delete img.dataset.src;
        delete img.dataset.srcset;
      }
      await img.decode();
      if (paused || document.hidden) return;
      current = next;
      slides.forEach((slide, index) => {
        const active = index === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.inert = !active;
      });
    } catch { /* Keep the current slide visible if the next image cannot load. */ }
    finally { loading = false; }
  }
  function schedule() {
    clearInterval(timer);
    toggle.textContent = paused ? 'Play animation' : 'Pause animation';
    toggle.setAttribute('aria-label', paused ? 'Play automatic vehicle rotation' : 'Pause automatic vehicle rotation');
    if (!paused && !document.hidden) timer = setInterval(rotate, 5000);
  }
  toggle.addEventListener('click', () => { paused = !paused; schedule(); });
  reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  schedule();
}
