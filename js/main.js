/**
 * Solomon Kayode — Portfolio Scripts
 * Matching approved design mockup functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Active Navigation Spy on Scroll
  const sections = document.querySelectorAll('section[id], body[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  window.addEventListener('scroll', () => {
    let current = 'top';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }, { passive: true });

  // 3. Contact Form Submission Handling
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');

  if (contactForm && formAlert) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = contactForm.querySelector('[name="name"]');
      const emailInput = contactForm.querySelector('[name="email"]');
      const messageInput = contactForm.querySelector('[name="message"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !email || !message) {
        alert('Please fill out all required fields.');
        return;
      }

      // Pre-filled WhatsApp link for instant chat
      const whatsappText = encodeURIComponent(
        `Hello Solomon! My name is ${name} (${email}).\nMessage: ${message}`
      );
      const waUrl = `https://wa.me/2348000000000?text=${whatsappText}`;

      formAlert.className = 'form-alert success';
      formAlert.innerHTML = `
        <strong>Message Sent!</strong> Thanks for reaching out, ${name}. I'll reply to <em>${email}</em> shortly.<br />
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color: #065F46; font-weight:700; text-decoration:underline; display:inline-block; margin-top:6px;">
          Fast-track via WhatsApp now &rarr;
        </a>
      `;

      contactForm.reset();
    });
  }
});
