// EmailJS keys are public by design (same ones the old site used).
if (window.emailjs) emailjs.init("bQTGHZcklzYHbUzby");

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Sending…";
  try {
    if (!window.emailjs) throw new Error("emailjs not loaded");
    await emailjs.sendForm("service_o7oy1nh", "template_q64hqrj", form);
    status.textContent = "Message sent. Thank you!";
    form.reset();
  } catch (err) {
    status.textContent = "Couldn't send. Please try again or message me on LinkedIn.";
  }
});
