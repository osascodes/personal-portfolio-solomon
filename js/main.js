/**
 * Solomon Kayode — Portfolio Scripts
 * Simple, fast, and zero fluff.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Email Copy Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = 'solomonkayode.dev@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2200);
      });
    });
  }

  // 3. Contact Form Submission
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const service = form.querySelector('[name="service"]').value;
      const message = form.querySelector('[name="message"]').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in your name, email, and message.');
        return;
      }

      // Pre-filled WhatsApp link for instant continuation
      const whatsappText = encodeURIComponent(
        `Hello Solomon! My name is ${name}.\nI am inquiring about: ${service}.\nMessage: ${message}`
      );
      const waUrl = `https://wa.me/2348000000000?text=${whatsappText}`;

      // Show clean confirmation
      feedback.className = 'form-feedback success';
      feedback.innerHTML = `
        <strong>Thank you, ${name}!</strong> Your message has been received. Solomon will reply to <em>${email}</em> shortly.<br />
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block; margin-top:8px; color:#22C55E; font-weight:600; text-decoration:underline;">
          Click here to also send this via WhatsApp &rarr;
        </a>
      `;

      form.reset();
    });
  }
});
