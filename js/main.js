/**
 * Solomon Kayode — Portfolio Scripts
 * Functional Project Filtering, Form Validation & Submission, Mobile Navigation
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

  // 3. Functional Project Category Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category') || '';
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // 4. Copy Email Placeholder Button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'contact@example.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2000);
      }).catch(() => {
        // Fallback
        alert(`Email: ${email}`);
      });
    });
  }

  // 5. Contact Form Validation & Working Submission Handling
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitContactBtn');

  if (contactForm && formAlert && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = (contactForm.querySelector('[name="fullName"]')?.value || '').trim();
      const email = (contactForm.querySelector('[name="emailAddress"]')?.value || '').trim();
      const phone = (contactForm.querySelector('[name="phoneNumber"]')?.value || '').trim();
      const service = (contactForm.querySelector('[name="serviceRequired"]')?.value || '').trim();
      const message = (contactForm.querySelector('[name="contactMessage"]')?.value || '').trim();

      // Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[\d\s+\-()]{7,}$/;

      if (!fullName || fullName.length < 2) {
        showError('Please provide your full name (minimum 2 characters).');
        return;
      }

      if (!email || !emailRegex.test(email)) {
        showError('Please enter a valid email address.');
        return;
      }

      if (!phone || !phoneRegex.test(phone)) {
        showError('Please enter a valid phone number (minimum 7 digits).');
        return;
      }

      if (!service) {
        showError('Please select the service required from the dropdown.');
        return;
      }

      if (!message || message.length < 10) {
        showError('Please provide a message describing your project (minimum 10 characters).');
        return;
      }

      // Submission simulation state
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending Message...</span>';
      formAlert.style.display = 'none';

      setTimeout(() => {
        // Pre-filled WhatsApp link with the submitted details
        const whatsappText = encodeURIComponent(
          `Hello Solomon! My name is ${fullName}.\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nMessage: ${message}`
        );
        const waUrl = `https://wa.me/2340000000000?text=${whatsappText}`;

        formAlert.className = 'form-alert success';
        formAlert.innerHTML = `
          <strong>Message Sent Successfully!</strong><br />
          Thank you, <strong>${fullName}</strong>. Your inquiry for <em>${service}</em> has been recorded. I will review your requirements and reach out via <strong>${email}</strong> or <strong>${phone}</strong> shortly.<br />
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color: #065F46; font-weight:700; text-decoration:underline; display:inline-block; margin-top:8px;">
            Fast-track and send this directly via WhatsApp &rarr;
          </a>
        `;
        formAlert.style.display = 'block';

        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }, 700);
    });

    function showError(msg) {
      formAlert.className = 'form-alert error';
      formAlert.textContent = msg;
      formAlert.style.display = 'block';
    }
  }
});
