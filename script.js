// Small enhancements
// Highlight active nav link based on current page
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// Back-to-top button (optional attach point)
