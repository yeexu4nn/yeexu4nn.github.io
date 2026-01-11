window.addEventListener('load', () => {
  const container = document.querySelector('.scene-bg');
  if (!container) return;

  let lastTime = 0; // track last star creation

  container.addEventListener('mousemove', (e) => {
    const now = Date.now();
    // throttle so you don't get a crazy amount of stars
    if (now - lastTime < 150) return;
    lastTime = now;

    const star = document.createElement('div');
    star.className = 'star';
    star.textContent = '★';

    // Mouse position relative to the scene container
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + 'px';
    star.style.top = y + 'px';

    container.appendChild(star);

    // Remove after animation
    setTimeout(() => star.remove(), 800);
  });
});
