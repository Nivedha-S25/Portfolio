/* ════════════════════════════════════════════
   PORTFOLIO – Main Script
   ════════════════════════════════════════════ */

function initializePortfolio() {
  /* ─── Navbar scroll effect ─── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── Lower-page video background ─── */
  const hero = document.getElementById('hero');
  const lowerPageVideo = document.getElementById('lowerPageVideo');
  if (hero && lowerPageVideo) {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle('lower-video-active', !entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(hero);
  }

  /* ─── Mobile menu toggle ─── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ─── Scroll-triggered reveal animations ─── */
  const revealTargets = document.querySelectorAll(
    '.section-tag, .section-title, .section-degree, .section-body, ' +
    '.skill-card, .edu-card, .cert-card, .achievement-item, ' +
    '.exp-card, .project-card, .contact-subtitle, .contact-row, .btn-connect'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger children within a grid
          const parent = entry.target.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter(c =>
              c.classList.contains('skill-card') ||
              c.classList.contains('cert-card') ||
              c.classList.contains('achievement-item') ||
              c.classList.contains('project-card') ||
              c.classList.contains('contact-row')
            );
            const index = siblings.indexOf(entry.target);
            if (index > 0) {
              entry.target.style.transitionDelay = `${index * 0.08}s`;
            }
          }
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ─── Expandable technical skill categories ─── */
  document.querySelectorAll('.skill-card[role="button"]').forEach(card => {
    const toggleSkillCard = () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    };

    card.addEventListener('click', toggleSkillCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleSkillCard();
      }
    });
  });

  /* ─── Expandable project details and demo videos ─── */
  const projectCards = document.querySelectorAll('.project-card');
  const closeProject = card => {
    const video = card.querySelector('.project-video');
    const demoButton = card.querySelector('.project-demo');
    video?.pause();
    card.classList.remove('is-open', 'is-demo-open');
    card.setAttribute('aria-expanded', 'false');
    demoButton?.setAttribute('aria-expanded', 'false');
    if (demoButton) demoButton.textContent = 'View Demo';
  };

  projectCards.forEach(card => {
    const toggleProject = () => {
      const wasOpen = card.classList.contains('is-open');
      projectCards.forEach(otherCard => closeProject(otherCard));
      if (!wasOpen) {
        card.classList.add('is-open');
        card.setAttribute('aria-expanded', 'true');
      }
    };

    card.addEventListener('click', (event) => {
      if (!event.target.closest('.project-demo, .project-video')) toggleProject();
    });
    card.addEventListener('keydown', (event) => {
      if (event.target !== card) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleProject();
      }
    });
  });

  document.querySelectorAll('.project-demo').forEach(button => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const card = button.closest('.project-card');
      const video = card?.querySelector('.project-video');
      if (!card || !video) return;

      const isOpen = card.classList.toggle('is-demo-open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.textContent = isOpen ? 'Hide Demo' : 'View Demo';
      if (isOpen) video.play().catch(() => {});
      else video.pause();
    });
  });

  /* ─── Smooth scroll for nav links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

if (document.getElementById('pageContent')) {
  document.addEventListener('portfolio-page-ready', initializePortfolio, { once: true });
} else {
  initializePortfolio();
}
