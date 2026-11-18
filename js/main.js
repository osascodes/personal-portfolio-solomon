/**
 * Main JavaScript Application Entrypoint
 * Solomon Kayode Portfolio
 */

import { initDeveloperConsole } from './console.js';
import { initContactSystem } from './contact.js';
import { initScrollAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize sub-systems
  initDeveloperConsole();
  initContactSystem();
  initScrollAnimations();

  // 2. Mobile Navigation Drawer Handling
  const navToggleBtn = document.getElementById('navToggleBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavLinks = document.querySelectorAll('#mobileNavDrawer .nav-link');

  if (navToggleBtn && mobileNavDrawer) {
    const toggleDrawer = () => {
      const isOpen = mobileNavDrawer.classList.toggle('open');
      navToggleBtn.classList.toggle('is-active', isOpen);
      navToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    navToggleBtn.addEventListener('click', toggleDrawer);

    // Close when clicking any link
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileNavDrawer.classList.contains('open')) {
          toggleDrawer();
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNavDrawer.classList.contains('open')) {
        toggleDrawer();
      }
    });
  }

  // 3. Interactive Technology Matrix Filter
  const filterButtons = document.querySelectorAll('.tech-filter-btn');
  const techCards = document.querySelectorAll('.tech-card');
  const techSearchInput = document.getElementById('techSearchInput');

  function filterTechItems(category = 'all', searchQuery = '') {
    const query = searchQuery.trim().toLowerCase();

    techCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category') || '';
      const cardName = (card.getAttribute('data-name') || '').toLowerCase();
      const cardDesc = (card.querySelector('.tech-card-desc')?.textContent || '').toLowerCase();

      const matchesCategory = (category === 'all' || cardCategory === category);
      const matchesSearch = (!query || cardName.includes(query) || cardDesc.includes(query));

      if (matchesCategory && matchesSearch) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  }

  let activeCategory = 'all';

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filterTechItems(activeCategory, techSearchInput ? techSearchInput.value : '');
    });
  });

  if (techSearchInput) {
    techSearchInput.addEventListener('input', (e) => {
      filterTechItems(activeCategory, e.target.value);
    });
  }

  // 4. Update dynamic copyright year if present
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 5. Smooth scroll with header offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
