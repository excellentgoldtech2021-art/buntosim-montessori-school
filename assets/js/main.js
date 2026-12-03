document.addEventListener('DOMContentLoaded', () => {
  // Six-photo hero slideshow: manual controls, dots, keyboard, and gentle autoplay.
  const slides = [...document.querySelectorAll('.slide')];
  const dotsHost = document.querySelector('.slide-dots');
  if (slides.length && dotsHost) {
    let current = 0;
    let timer;
    const dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Show photo ${i + 1}`);
      dot.setAttribute('role', 'tab');
      dot.addEventListener('click', () => show(i));
      dotsHost.append(dot);
      return dot;
    });
    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => {
        slide.classList.toggle('is-active', n === current);
        slide.setAttribute('aria-hidden', n !== current);
        dots[n].classList.toggle('active', n === current);
        dots[n].setAttribute('aria-selected', n === current);
      });
      restart();
    }
    function restart() { clearInterval(timer); timer = setInterval(() => show(current + 1), 5000); }
    document.querySelector('.slide-prev')?.addEventListener('click', () => show(current - 1));
    document.querySelector('.slide-next')?.addEventListener('click', () => show(current + 1));
    const gallery = document.querySelector('.slideshow');
    gallery.addEventListener('mouseenter', () => clearInterval(timer));
    gallery.addEventListener('mouseleave', restart);
    gallery.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); });
    gallery.tabIndex = 0;
    show(0);
  }

  // Reveal content as it enters the viewport, with a no-observer fallback.
  const revealSelector = '.section-header,.card,.program-card,.gallery-item,.hero-grid > div,.contact-grid > div,.section h2,.section h3,.section h4,.section p,.section li,.page-hero h1,.page-hero p,.hero h1,.hero-lead,.hero-actions,.hero-stats,.cta-banner h2,.cta-banner p,.footer-grid > div';
  const revealTargets = [...new Set(document.querySelectorAll(revealSelector))].filter(el => !el.closest('.slide') && !el.closest('.nav-links'));
  revealTargets.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${Math.min(i % 5, 4) * 55}ms`; });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add('in-view'));
  // Mobile Navigation Toggle
  const toggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const expanded = navLinks.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  // Gallery Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.filter;
        galleryItems.forEach(item => {
          if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const cap = item.querySelector('.gallery-caption');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) {
          lightboxCaption.textContent = cap ? cap.textContent : img.alt;
        }
        lightbox.classList.add('open');
      });
    });

    const closeLightbox = () => lightbox.classList.remove('open');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Admission Inquiry Form
  const inquiryForm = document.getElementById('admission-form');
  const formAlert = document.getElementById('form-alert');
  if (inquiryForm && formAlert) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentName = document.getElementById('parent-name')?.value.trim() || 'Parent';
      const childAge = document.getElementById('program-select')?.value || 'Montessori Program';
      formAlert.innerHTML = `<strong>Thank you, ${parentName}!</strong> Your inquiry for <em>${childAge}</em> has been received. Our admissions desk will reach out shortly, or you can call us directly on <a href="tel:08039404632" style="text-decoration:underline;font-weight:700;">0803 940 4632</a>.`;
      formAlert.style.display = 'block';
      inquiryForm.reset();
    });
  }
});
