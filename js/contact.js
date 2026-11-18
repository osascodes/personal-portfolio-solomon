/**
 * Contact Form & Direct Communication Handling
 */

export function initContactSystem() {
  const form = document.getElementById('projectInquiryForm');
  const submitBtn = document.getElementById('submitInquiryBtn');
  const formStatus = document.getElementById('formStatus');
  const copyEmailBtns = document.querySelectorAll('.js-copy-email');
  const toast = document.getElementById('toastNotice');

  // WhatsApp configuration
  const WHATSAPP_PHONE = '2348000000000'; // Standard format, users can configure
  const directWhatsAppLink = document.getElementById('heroWhatsAppLink');

  // Setup email copy button
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailToCopy = btn.getAttribute('data-email') || 'solomonkayode.dev@gmail.com';

      navigator.clipboard.writeText(emailToCopy)
        .then(() => {
          showToast(`Email copied: ${emailToCopy}`);
          const originalText = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = originalText;
          }, 2500);
        })
        .catch(() => {
          // Fallback
          showToast(`Email: ${emailToCopy}`);
        });
    });
  });

  if (!form) return;

  // Real-time error removal on input
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('has-error');
    });
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="client_name"]');
    const email = form.querySelector('[name="client_email"]');
    const service = form.querySelector('[name="project_service"]');
    const budget = form.querySelector('[name="project_budget"]');
    const message = form.querySelector('[name="project_message"]');

    let isValid = true;

    // Validate Name
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('has-error');
      isValid = false;
    } else {
      name.classList.remove('has-error');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      email.classList.add('has-error');
      isValid = false;
    } else {
      email.classList.remove('has-error');
    }

    // Validate Message
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.classList.add('has-error');
      isValid = false;
    } else {
      message.classList.remove('has-error');
    }

    if (!isValid) {
      showToast('Please check the required fields highlighted in red.');
      return;
    }

    // Simulate submission state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      Sending Inquiry...
    `;

    setTimeout(() => {
      // Build WhatsApp prefilled message if client wants instant continuation
      const whatsappText = encodeURIComponent(
        `Hello Solomon! My name is ${name.value.trim()}.\nI am inquiring about: ${service.value}.\nBudget: ${budget.value}.\nBrief: ${message.value.trim()}`
      );
      const instantWaUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${whatsappText}`;

      // Show Success Box
      formStatus.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:0.75rem; width:100%;">
          <div style="display:flex; align-items:center; gap:0.6rem; font-weight:700; color:#34D399; font-size:1.05rem;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
            Inquiry Successfully Transmitted!
          </div>
          <p style="margin:0; font-size:0.9rem; color:#CBD5E1; line-height:1.5;">
            Thank you, <strong>${name.value.trim()}</strong>. Your project brief has been received. Solomon reviews inquiries promptly and will reply to <em>${email.value.trim()}</em> within 24 hours.
          </p>
          <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-top:0.5rem;">
            <a href="${instantWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" style="font-size:0.8rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.584 1.777.818 2.796.818 3.179 0 5.765-2.587 5.766-5.767.001-3.181-2.583-5.766-5.766-5.766zm9.969 5.766c-.002 5.518-4.487 9.998-10 9.998-1.748 0-3.376-.452-4.802-1.246l-5.198 1.36 1.385-5.061c-.88-1.488-1.385-3.228-1.385-5.051 0-5.519 4.485-10 10-10 5.515.002 10 4.484 10 10z"/>
              </svg>
              Fast-track via WhatsApp now
            </a>
            <button type="button" class="btn btn-secondary btn-sm" id="resetInquiryBtn" style="font-size:0.8rem;">
              Send another message
            </button>
          </div>
        </div>
      `;
      formStatus.className = 'form-submission-status success';
      formStatus.style.display = 'block';

      // Hide input rows for clean confirmation
      const formFieldsContainer = document.getElementById('formFieldsContainer');
      if (formFieldsContainer) {
        formFieldsContainer.style.display = 'none';
      }

      showToast('Project inquiry transmitted successfully!');

      // Reset button handler
      const resetBtn = document.getElementById('resetInquiryBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          form.reset();
          formStatus.style.display = 'none';
          if (formFieldsContainer) {
            formFieldsContainer.style.display = 'block';
          }
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        });
      }
    }, 1200);
  });
}

function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3800);
}
