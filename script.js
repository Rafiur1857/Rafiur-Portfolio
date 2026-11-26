/* ==========================================================================
   MD. RAFIUR RAHMAN — FINAL MULTI-PAGE PORTFOLIO INTERACTIVITY
   Re-triggering Scroll Reveal | Safe Null Guards across all 6 HTML Pages
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.add('page-loaded');
  });

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem('rafiur-theme') || 'dark';

  function applyTheme(theme) {
    rootEl.setAttribute('data-theme', theme);
    localStorage.setItem('rafiur-theme', theme);
    if (themeToggle) {
      themeToggle.innerHTML =
        theme === 'light'
          ? '<i class="fa-solid fa-moon"></i>'
          : '<i class="fa-solid fa-sun"></i>';
      themeToggle.setAttribute(
        'aria-label',
        theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'
      );
    }
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme =
        rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Navbar, Mobile Slide-Out Drawer & Back-to-Top
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const backToTopBtn = document.getElementById('backToTop');

  function setDrawerState(isOpen) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('open', isOpen);
    navToggle.classList.toggle('open', isOpen);
    if (navBackdrop) navBackdrop.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      setDrawerState(!navMenu.classList.contains('open'));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setDrawerState(false));
    }

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 24);
      if (backToTopBtn) backToTopBtn.classList.toggle('visible', y > 380);
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Dynamic Typing Role Effect (Home Page)
     ------------------------------------------------------------------------ */
  const typedRoleEl = document.getElementById('typed-role');
  if (typedRoleEl) {
    const roles = [
      'UX/UI Designer',
      'Software Engineering Student',
      'Photographer & Video Editor',
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    function typeLoop() {
      const current = roles[roleIdx];
      charIdx += isDeleting ? -1 : 1;
      typedRoleEl.textContent = current.substring(0, charIdx);

      let delay = isDeleting ? 45 : 85;
      if (!isDeleting && charIdx === current.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 340;
      }
      setTimeout(typeLoop, delay);
    }
    setTimeout(typeLoop, 1700);
  }

  /* ------------------------------------------------------------------------
     4. Re-triggering Scroll Reveal & Skill Bar Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 3) * 60}ms`;
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            } else {
              entry.target.classList.remove('active');
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('active'));
    }
  }

  /* ------------------------------------------------------------------------
     5. Category Filter Tabs (Projects Page: All / Web & Software / UI/UX)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-case-card');

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.filter;

        projectCards.forEach((card) => {
          const matches =
            category === 'all' || card.dataset.category === category;
          card.classList.toggle('hidden', !matches);
          if (matches) {
            card.classList.remove('active');
            requestAnimationFrame(() => card.classList.add('active'));
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. UI/UX 10-Slide Showcase Carousel (Projects Page)
     ------------------------------------------------------------------------ */
  const carousel = document.getElementById('uiuxCarousel');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('carouselDots');
    let currentSlide = 0;
    let timer = null;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to mockup ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

    function goToSlide(idx) {
      currentSlide = (idx + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => goToSlide(currentSlide + 1), 4500);
    };

    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', startAuto);
    startAuto();

    let touchX = 0;
    carousel.addEventListener(
      'touchstart',
      (e) => {
        touchX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    carousel.addEventListener('touchend', (e) => {
      const diff = touchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    });
  }

  /* ------------------------------------------------------------------------
     7. Full-Screen Interactive Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));

  if (lightbox && triggers.length) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    let activeIdx = 0;

    function showItem(idx) {
      activeIdx = (idx + triggers.length) % triggers.length;
      const target = triggers[activeIdx];
      lightboxImg.src = target.getAttribute('src');
      lightboxImg.alt = target.getAttribute('alt') || 'Preview';
      lightboxCaption.textContent = target.dataset.caption || target.getAttribute('alt') || '';
    }

    function openBox(idx) {
      showItem(idx);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeBox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    triggers.forEach((el, idx) => el.addEventListener('click', () => openBox(idx)));
    if (closeBtn) closeBtn.addEventListener('click', closeBox);
    if (prevBtn) prevBtn.addEventListener('click', () => showItem(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showItem(activeIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeBox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeBox();
      if (e.key === 'ArrowLeft') showItem(activeIdx - 1);
      if (e.key === 'ArrowRight') showItem(activeIdx + 1);
    });
  }

  /* ------------------------------------------------------------------------
     8. Toast, Copy-to-Clipboard & Contact Form Validation
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = [
        { id: 'senderName', check: (v) => v.length >= 2 },
        { id: 'senderEmail', check: (v) => emailRegex.test(v) },
        { id: 'subject', check: (v) => v.length >= 3 },
        { id: 'message', check: (v) => v.length >= 10 },
      ];

      fields.forEach(({ id, check }) => {
        const input = document.getElementById(id);
        const group = input.closest('.form-group');
        const valid = check(input.value.trim());
        group.classList.toggle('has-error', !valid);
        if (!valid) isValid = false;
      });

      if (!isValid) {
        showToast('Please fix the highlighted fields.');
        return;
      }

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      const body = `Hello Rafiur,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      showToast('Opening your email client...');
      window.location.href = `mailto:rafi157321@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    });
  }
});