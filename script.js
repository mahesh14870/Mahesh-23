/* ═══════════════════════════════════════════════════
   MAHESH NAKKALAPALLY — PORTFOLIO SCRIPT
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. LOADER ─────────────────────────────────── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      triggerHeroAnimations();
    }, 1400);
  });
  // Prevent scroll while loading
  document.body.style.overflow = 'hidden';


  /* ── 2. CUSTOM CURSOR ───────────────────────────── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let   mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left     = mx + 'px';
    cursor.style.top      = my + 'px';
    cursorRing.style.left = mx + 'px';
    cursorRing.style.top  = my + 'px';
  });

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .tool-card, .ind-card, .spec-tag');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      cursorRing.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursorRing.classList.remove('hovered');
    });
  });


  /* ── 3. NAV SCROLL BEHAVIOUR ────────────────────── */
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ── 4. MOBILE MENU ─────────────────────────────── */
  const burger     = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.classList.remove('open');
    });
  });


  /* ── 5. SCROLL REVEAL ───────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal-up, .reveal-right')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ── 6. HERO ANIMATIONS (post-loader) ───────────── */
  function triggerHeroAnimations() {
    const heroEls = document.querySelectorAll('.hero .reveal-up, .hero .reveal-right');
    heroEls.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 100 + i * 120);
    });
  }


  /* ── 7. ANIMATED COUNTERS ───────────────────────── */
  const counters = document.querySelectorAll('.stat-num[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out quart
      const eased    = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }


  /* ── 8. TOOL BAR ANIMATIONS ─────────────────────── */
  const toolCards = document.querySelectorAll('.tool-card');

  const toolObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Small delay per card
        const cards = [...document.querySelectorAll('.tool-card')];
        const idx   = cards.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('animate'), idx * 80);
        toolObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  toolCards.forEach(card => toolObserver.observe(card));


  /* ── 9. ACTIVE NAV LINK ON SCROLL ───────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ── 10. SMOOTH SCROLL OFFSET ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // nav height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ── 11. PARALLAX HERO BG TEXT ───────────────────── */
  const bgText = document.querySelector('.hero-bg-text');
  if (bgText) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      bgText.style.transform = `translateY(${y * 0.25}px)`;
    }, { passive: true });
  }


  /* ── 12. SPECIALTY TAG RIPPLE ────────────────────── */
  document.querySelectorAll('.spec-tag').forEach(tag => {
    tag.addEventListener('click', function(e) {
      const rect   = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 4px; height: 4px;
        background: rgba(201,169,110,0.4);
        border-radius: 50%;
        left: ${e.clientX - rect.left}px;
        top:  ${e.clientY - rect.top}px;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleAnim 0.5s ease forwards;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframe
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes rippleAnim {
      to { transform: translate(-50%,-50%) scale(40); opacity: 0; }
    }
    .nav-links a.active { color: #f0ede8; }
    .nav-links a.active::after { width: 100%; }
  `;
  document.head.appendChild(rippleStyle);

});
