window.addEventListener('load', () => {
  const container = document.querySelector('.scene-bg');
  if (!container) return;

  let lastTime = 0;

  container.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastTime < 150) return;
    lastTime = now;

    const star = document.createElement('div');
    star.className = 'star';
    star.textContent = '★';

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + 'px';
    star.style.top = y + 'px';

    container.appendChild(star);

    setTimeout(() => star.remove(), 800);
  });
});
