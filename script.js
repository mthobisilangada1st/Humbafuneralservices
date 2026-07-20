document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Day / Night theme toggle ---------- */
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('humba-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
  } else if (prefersDark) {
    body.setAttribute('data-theme', 'night');
  }

  themeToggle.addEventListener('click', () => {
    const current = body.getAttribute('data-theme');
    const next = current === 'night' ? 'day' : 'night';
    body.setAttribute('data-theme', next);
    localStorage.setItem('humba-theme', next);
  });

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Contact section form tabs (Contact Us / Get a Quote) ---------- */
  const formTabs = document.querySelectorAll('.form-tab');
  const siteForms = document.querySelectorAll('.contact-forms .site-form');

  function activateTab(formId) {
    formTabs.forEach(t => t.classList.toggle('active', t.dataset.form === formId));
    siteForms.forEach(f => f.classList.toggle('active', f.id === formId));
  }

  formTabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.form));
  });

  /* ---------- Jump to the quote form below (nav "Get Quote" / hero "Get a Quote") ---------- */
  function goToQuoteForm(prefill) {
    activateTab('quoteForm');
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    const detailsField = document.getElementById('qDetails');
    if (prefill && detailsField) detailsField.value = prefill;
    document.getElementById('qName')?.focus();
  }

  ['openQuoteBtn', 'heroQuoteBtn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', (e) => { e.preventDefault(); goToQuoteForm(); });
  });

  /* ---------- Plan "Get This Plan" buttons — go to quote form with the plan pre-filled ---------- */
  document.querySelectorAll('.js-plan-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan || '';
      goToQuoteForm(`I'm interested in the ${plan}.`);
    });
  });

  /* ---------- Resource cards — go to contact form with a prewritten request message ---------- */
  document.querySelectorAll('.js-resource-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const resource = btn.dataset.resource || '';
      activateTab('contactForm');
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
      const msgField = document.getElementById('cMessage');
      if (msgField) msgField.value = `Hi, I'd like to receive the "${resource}" guide, please.`;
      document.getElementById('cName')?.focus();
    });
  });

  /* ---------- "Share Your Experience" — scrolls to contact until a reviews form exists ---------- */
  const openReviewBtn = document.getElementById('openReviewBtn');
  if (openReviewBtn) {
    openReviewBtn.addEventListener('click', () => {
      activateTab('contactForm');
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('cMessage')?.focus();
    });
  }

  /* ---------- Gallery slideshow ---------- */
  const track = document.getElementById('slideshowTrack');
  const dotsWrap = document.getElementById('slideDots');
  if (track && dotsWrap) {
    const slides = Array.from(track.children);
    let current = 0;
    let timer;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function startAutoplay() {
      timer = setInterval(() => goToSlide(current + 1), 5000);
    }
    function stopAutoplay() { clearInterval(timer); }

    document.getElementById('slidePrev')?.addEventListener('click', () => { goToSlide(current - 1); stopAutoplay(); startAutoplay(); });
    document.getElementById('slideNext')?.addEventListener('click', () => { goToSlide(current + 1); stopAutoplay(); startAutoplay(); });

    const slideshow = document.getElementById('gallerySlideshow');
    slideshow?.addEventListener('mouseenter', stopAutoplay);
    slideshow?.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  /* ---------- Form submission handling ----------
     NOTE: These forms have no backend yet. This shows a success message
     and logs the data — wire up to Formspree, EmailJS, WhatsApp deep link,
     or a real backend endpoint before going live. */
  function handleFormSubmit(form) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const data = Object.fromEntries(new FormData(form).entries());
      console.log('Form submission (wire up a real endpoint):', data);
      if (status) status.textContent = 'Thank you — we\'ve received your message and will be in touch shortly.';
      form.reset();
    });
  }

  ['contactForm', 'quoteForm'].forEach(id => handleFormSubmit(document.getElementById(id)));

  /* ---------- Header shrink on scroll (subtle) ---------- */
  const header = document.getElementById('siteHeader');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 12 ? '0 6px 20px -12px rgba(0,0,0,.25)' : 'none';
    lastY = window.scrollY;
  });

});