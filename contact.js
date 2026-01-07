const form = document.getElementById('contactForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent successfully 🚀');
  form.reset();
});