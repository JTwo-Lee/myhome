/* ==========================================================================
   hopeNjoy soft. — Pure Static UI Interactions (No Backend Required)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile navigation drawer
  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Scroll reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Projects category/company filter (client-side static filtering)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const companyGroups = document.querySelectorAll('.company-group[data-category]');
  if (filterBtns.length > 0 && (projectCards.length > 0 || companyGroups.length > 0)) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const toggleEl = (el) => {
          const elCat = el.dataset.category;
          if (category === 'all' || elCat === category) {
            el.classList.remove('hidden');
          } else {
            el.classList.add('hidden');
          }
        };

        projectCards.forEach(toggleEl);
        companyGroups.forEach(toggleEl);
      });
    });
  }

  // 5. Copy email button on Contact page
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyToast = document.getElementById('copyToast');
  if (copyBtn && copyToast) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'contact@hopenjoysoft.kro.kr';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          copyToast.classList.add('show');
          setTimeout(() => copyToast.classList.remove('show'), 2200);
        });
      }
    });
  }

  // 6. Home Hero Auto-Sliding Photo Showcase (Instant Ken Burns + Crossfade)
  const heroSlider = document.getElementById('heroSlider');
  if (heroSlider) {
    const slides = heroSlider.querySelectorAll('.hero-slide');
    const dots = heroSlider.querySelectorAll('.hero-slider-dot');
    let current = 0;
    let timer = null;

    const showSlide = (idx) => {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.remove('active');
        if (i === current) {
          // Restart Ken Burns animation cleanly on each active slide
          void s.offsetWidth;
          s.classList.add('active');
        }
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const startAuto = (firstDelay) => {
      if (timer) clearTimeout(timer);
      const delay = typeof firstDelay === 'number' ? firstDelay : 3800;
      timer = setTimeout(() => {
        showSlide(current + 1);
        startAuto(3800);
      }, delay);
    };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        startAuto(3800);
      });
    });

    // Trigger immediate motion on first slide, first transition after 3.2s
    showSlide(0);
    startAuto(3200);
  }
});
