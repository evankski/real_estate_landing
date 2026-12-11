// Keep the mobile shortcuts out of the way while the inquiry form is visible.
if ('IntersectionObserver' in window) {
  const shortcuts = document.querySelector('.quick-contact');
  const observer = new IntersectionObserver(([entry]) => {
    shortcuts.hidden = entry.isIntersecting;
  });
  observer.observe(document.getElementById('contactForm'));
}
