const form = document.getElementById('contactForm');
const status = document.getElementById('form-status');

if (window.emailjs) emailjs.init('bQTGHZcklzYHbUzby');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return; // browser checks required fields and email format
  if (!window.emailjs) {
    status.textContent = 'The form is offline right now. Please reach me on LinkedIn.';
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true;
  status.textContent = 'Sending…';
  try {
    await emailjs.sendForm('service_o7oy1nh', 'template_q64hqrj', form);
    status.textContent = "Thanks! Your message is on its way.";
    form.reset();
  } catch {
    status.textContent = "That didn't send. Please try again, or reach me on LinkedIn.";
  } finally {
    btn.disabled = false;
  }
});
