// Navigation active state
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const frame = document.getElementById('pageFrame');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      if (frame) {
        const href = item.dataset.href || item.getAttribute('href');
        if (href) frame.src = href;
      }
      return false;
    });
  });

  // Set dashboard active by default
  const defaultItem = document.querySelector('[data-page="dashboard"]');
  if (defaultItem) defaultItem.classList.add('active');
});
