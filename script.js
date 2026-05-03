/* ════════════════════════════════════════════
   PORTFOLIO – Main Script
   ════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ─── Navbar scroll effect ─── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── Mobile menu toggle ─── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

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
});
