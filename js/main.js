(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const bookingModal = document.getElementById('bookingModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const bookNowHeader = document.getElementById('bookNowHeader');
  const resortsDropdown = document.getElementById('resortsDropdown');
  const resortsTrigger = document.getElementById('resortsTrigger');
  const bookingForm = document.getElementById('bookingForm');
  const modalBookingForm = document.getElementById('modalBookingForm');
  const contactForm = document.getElementById('contactForm');
  const reviewsSlider = document.getElementById('reviewsSlider');
  const reviewPrev = document.getElementById('reviewPrev');
  const reviewNext = document.getElementById('reviewNext');
  const reviewDots = document.getElementById('reviewDots');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  const SCROLL_SECTIONS = ['rooms', 'experiences', 'packages', 'dining', 'spa', 'conferences', 'gallery'];

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const offset = header.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: 'smooth' });
    if (history.replaceState) {
      history.replaceState(null, '', '#' + id);
    }
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  }

  function setActiveNav(sectionId) {
    navLinks.querySelectorAll('a').forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + sectionId);
    });
  }

  function updateActiveNavOnScroll() {
    const offset = header.offsetHeight + 80;
    let current = '';

    SCROLL_SECTIONS.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) {
        current = id;
      }
    });

    if (current) {
      setActiveNav(current);
    } else {
      navLinks.querySelectorAll('a').forEach(function (link) {
        link.classList.remove('active');
      });
    }
  }

  // Smooth scroll navigation
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      scrollToSection(id);
    });
  });

  window.addEventListener('hashchange', function () {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
      scrollToSection(hash);
    }
  });

  if (window.location.hash) {
    const hash = window.location.hash.replace('#', '');
    if (document.getElementById(hash)) {
      setTimeout(function () { scrollToSection(hash); }, 100);
    }
  }

  // Header scroll effect
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNavOnScroll();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // Resorts dropdown
  if (resortsTrigger && resortsDropdown) {
    resortsTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = resortsDropdown.classList.toggle('open');
      resortsTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function () {
      resortsDropdown.classList.remove('open');
      resortsTrigger.setAttribute('aria-expanded', 'false');
    });
  }

  // Booking modal
  function openModal() {
    bookingModal.classList.add('open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    bookingModal.classList.remove('open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  bookNowHeader.addEventListener('click', openModal);
  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);

  document.querySelectorAll('.book-trigger').forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
    }
  });

  // Set default check-in/out dates
  function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkOut = new Date(today);
    checkOut.setDate(checkOut.getDate() + 2);

    const format = function (d) {
      return d.toISOString().split('T')[0];
    };

    const checkInEl = document.getElementById('checkIn');
    const checkOutEl = document.getElementById('checkOut');
    const modalCheckIn = document.getElementById('modalCheckIn');
    const modalCheckOut = document.getElementById('modalCheckOut');

    if (checkInEl) checkInEl.value = format(tomorrow);
    if (checkOutEl) checkOutEl.value = format(checkOut);
    if (modalCheckIn) modalCheckIn.value = format(tomorrow);
    if (modalCheckOut) modalCheckOut.value = format(checkOut);

    const minDate = format(today);
    document.querySelectorAll('input[type="date"]').forEach(function (input) {
      input.setAttribute('min', minDate);
    });
  }

  setDefaultDates();

  // Form submissions (demo)
  function handleBookingSubmit(e) {
    e.preventDefault();
    alert('Thank you! Your booking request has been received. Our reservations team will contact you shortly.');
    if (e.target.closest('.modal')) closeModal();
    e.target.reset();
    setDefaultDates();
  }

  bookingForm.addEventListener('submit', handleBookingSubmit);
  modalBookingForm.addEventListener('submit', handleBookingSubmit);

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you within 24 hours.');
    contactForm.reset();
  });

  // Reviews slider
  const reviewCards = reviewsSlider.querySelectorAll('.review-card');
  let currentReview = 0;

  function showReview(index) {
    if (index < 0) index = reviewCards.length - 1;
    if (index >= reviewCards.length) index = 0;
    currentReview = index;

    reviewCards.forEach(function (card, i) {
      card.classList.toggle('active', i === currentReview);
    });

    reviewDots.querySelectorAll('.review-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentReview);
    });
  }

  reviewCards.forEach(function (_, i) {
    const dot = document.createElement('button');
    dot.className = 'review-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Review ' + (i + 1));
    dot.addEventListener('click', function () { showReview(i); });
    reviewDots.appendChild(dot);
  });

  reviewPrev.addEventListener('click', function () { showReview(currentReview - 1); });
  reviewNext.addEventListener('click', function () { showReview(currentReview + 1); });

  setInterval(function () {
    showReview(currentReview + 1);
  }, 6000);

  // Gallery lightbox
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item img').forEach(function (img) {
    img.addEventListener('click', function () {
      openLightbox(img.src);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Gallery category filters
  const galleryFilters = document.getElementById('galleryFilters');
  if (galleryFilters) {
    galleryFilters.querySelectorAll('.gallery-filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.dataset.filter;
        galleryFilters.querySelectorAll('.gallery-filter').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        document.querySelectorAll('.gallery-grid-expanded .gallery-item').forEach(function (item) {
          const category = item.dataset.category;
          const show = filter === 'all' || category === filter;
          item.classList.toggle('gallery-hidden', !show);
        });
      });
    });
  }

  // Fade-in on scroll
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.room-card, .package-card, .experience-item, .gallery-item, .experience-card, .explore-card').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();
