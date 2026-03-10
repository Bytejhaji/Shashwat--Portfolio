// Initialize EmailJS
(function () {
  emailjs.init("6etEVgs4T4WZTY9-1");
})();

// Vanta Background with custom 2026 settings
VANTA.WAVES({
  el: "#vanta-bg",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x020f35,
  shininess: 35.00,
  waveHeight: 20.00,
  waveSpeed: 0.75,
  zoom: 0.65
});
// Scroll Reveal Observer
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
    }
  });
}, observerOptions);

document.querySelectorAll('.bento-item, .project-card').forEach(el => observer.observe(el));