/**
 * Solomon Kayode — Portfolio Scripts
 * Navigation, Filtering, Form Validation & Email Delivery, Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  // Enable animations only when JS is available
  document.body.classList.add('js-enabled');

  // 1. Mobile Menu Toggle with Hamburger → X
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('menu-open', isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // 2. Active Navigation Spy on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  window.addEventListener('scroll', () => {
    let current = 'top';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '') || '';
      link.classList.toggle('active', href === current);
    });
  }, { passive: true });

  // 3. Project Category Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category') || '';
        card.classList.toggle('is-hidden', filterValue !== 'all' && cardCategory !== filterValue);
      });
    });
  });

  // 4. Copy Email
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailValue = document.getElementById('emailValue');
  if (copyEmailBtn && emailValue) {
    copyEmailBtn.addEventListener('click', () => {
      const email = emailValue.textContent?.trim() || '';
      navigator.clipboard.writeText(email).then(() => {
        const original = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => { copyEmailBtn.textContent = original; }, 2000);
      }).catch(() => {
        alert(`Email: ${email}`);
      });
    });
  }

  // 5. Contact Form — Validation + Real Email Delivery via Formspree
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitContactBtn');

  // IMPORTANT: Replace with your Formspree form endpoint after creating one
  // Go to https://formspree.io → New Form → set recipient to ayewumisolomon@gmail.com → copy the form URL
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

  if (contactForm && formAlert && submitBtn) {
    const fields = {
      fullName: { el: contactForm.querySelector('#fullName'), error: document.getElementById('fullName-error'), validate: v => v.trim().length >= 2 },
      emailAddress: { el: contactForm.querySelector('#emailAddress'), error: document.getElementById('emailAddress-error'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      phoneNumber: { el: contactForm.querySelector('#phoneNumber'), error: document.getElementById('phoneNumber-error'), validate: v => /^[\d\s+\-()]{7,}$/.test(v.trim()) },
      serviceRequired: { el: contactForm.querySelector('#serviceRequired'), error: document.getElementById('serviceRequired-error'), validate: v => v.trim() !== '' },
      contactMessage: { el: contactForm.querySelector('#contactMessage'), error: document.getElementById('contactMessage-error'), validate: v => v.trim().length >= 10 }
    };

    const messages = {
      fullName: 'Please provide your full name (at least 2 characters).',
      emailAddress: 'Please enter a valid email address.',
      phoneNumber: 'Please enter a valid phone number.',
      serviceRequired: 'Please select a service.',
      contactMessage: 'Message must be at least 10 characters.'
    };

    function clearErrors() {
      Object.values(fields).forEach(f => {
        if (f.el) f.el.classList.remove('error');
        if (f.error) {
          f.error.textContent = '';
          f.error.classList.remove('visible');
        }
      });
      formAlert.className = 'form-alert';
      formAlert.style.display = 'none';
    }

    function showFieldError(key) {
      const f = fields[key];
      if (f.el) f.el.classList.add('error');
      if (f.error) {
        f.error.textContent = messages[key];
        f.error.classList.add('visible');
      }
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      let isValid = true;
      const data = {};

      for (const [key, field] of Object.entries(fields)) {
        const value = field.el?.value || '';
        data[key] = value.trim();
        if (!field.validate(value)) {
          showFieldError(key);
          isValid = false;
        }
      }

      if (!isValid) {
        formAlert.className = 'form-alert error';
        formAlert.textContent = 'Please fix the errors above.';
        formAlert.style.display = 'block';
        return;
      }

      // Prevent duplicate submissions
      submitBtn.disabled = true;
      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending…</span>';

      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: data.fullName,
            email: data.emailAddress,
            phone: data.phoneNumber,
            service: data.serviceRequired,
            message: data.contactMessage,
            _subject: `New Portfolio Inquiry from ${data.fullName}`
          })
        });

        if (response.ok) {
          formAlert.className = 'form-alert success';
          formAlert.innerHTML = `<strong>Message sent successfully!</strong><br>Thank you, ${data.fullName}. I’ll get back to you at ${data.emailAddress} soon.`;
          formAlert.style.display = 'block';
          contactForm.reset();
        } else {
          throw new Error('Delivery failed');
        }
      } catch (err) {
        formAlert.className = 'form-alert error';
        formAlert.innerHTML = `Could not send the message right now. Please email me directly at <a href="mailto:ayewumisolomon@gmail.com" style="color:#991B1B;font-weight:600;">ayewumisolomon@gmail.com</a> or try again later.`;
        formAlert.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
      }
    });
  }

  // 6. Scroll-triggered reveals
  const revealElements = document.querySelectorAll('.about-section, .services-section, .tech-section, .projects-section, .contact-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});
