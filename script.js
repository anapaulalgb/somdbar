// ============================================
// SOM D'BAR — script.js
// ============================================

// ---- HEADER SCROLL ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.style.background = 'rgba(11, 11, 13, 0.97)';
  } else {
    header.style.background = 'rgba(11, 11, 13, 0.85)';
  }
});

// ---- HAMBURGER / MOBILE NAV ----
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
  });
});

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq__item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
    });

    // Toggle current
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---- TESTIMONIALS SLIDER ----
const track = document.getElementById('testimonialsTrack');
const testimonials = track ? Array.from(track.querySelectorAll('.testimonial')) : [];
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let autoSlideInterval;

function getVisibleCount() {
  const w = window.innerWidth;
  if (w <= 768) return 1;
  if (w <= 960) return 2;
  return 3;
}

function goToSlide(idx) {
  const count = getVisibleCount();
  const maxIdx = Math.max(0, testimonials.length - count);
  currentSlide = Math.min(Math.max(idx, 0), maxIdx);

  const w = testimonials[0] ? testimonials[0].offsetWidth + 24 : 0;
  track.style.transform = `translateX(-${currentSlide * w}px)`;
  track.style.transition = 'transform 0.4s ease';

  dots.forEach((d, i) => d.classList.toggle('dot--active', i === currentSlide));
}

document.getElementById('prevBtn')?.addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  resetAutoSlide();
});
document.getElementById('nextBtn')?.addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  resetAutoSlide();
});
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    goToSlide(parseInt(dot.dataset.idx));
    resetAutoSlide();
  });
});

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    const count = getVisibleCount();
    const maxIdx = Math.max(0, testimonials.length - count);
    const next = currentSlide >= maxIdx ? 0 : currentSlide + 1;
    goToSlide(next);
  }, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

startAutoSlide();
window.addEventListener('resize', () => goToSlide(currentSlide));

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll(
  '.step, .benefit, .testimonial, .faq__item, .experience__content, .experience__visual, .hero__content, .hero__visual'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => observer.observe(el));

// ---- STAGGER CHILDREN ANIMATION ----
function staggerChildren(parent, selector, delay = 100) {
  const children = parent.querySelectorAll(selector);
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * delay}ms`;
  });
}

staggerChildren(document.querySelector('.steps'), '.step', 120);
staggerChildren(document.querySelector('.benefits'), '.benefit', 120);
