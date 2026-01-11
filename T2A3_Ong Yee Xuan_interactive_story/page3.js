window.addEventListener('load', () => {
  const container = document.querySelector('.container');
  const triangles = document.querySelector('.triangle-transition');
  const flash = document.querySelector('.flash');
  const sound = document.getElementById('cameraSound');

  // ==========================
  // 1. Suspense shake UNDER the cover
  // ==========================
  container.classList.add('shake');

  // 2. Camera click + flash
  setTimeout(() => {
    if (sound) {
      sound.currentTime = 0;
      sound.volume = 0.6;
      sound.play().catch(() => {});
    }
    flash.classList.add('active');
  }, 600);

  // 3. Reveal Page 3 (triangles open)
  setTimeout(() => {
    triangles.classList.add('open');
  }, 900);

  // Remove flash overlay after animation
  flash.addEventListener(
    'animationend',
    () => {
      flash.classList.remove('active');
    },
    { once: true }
  );

  // ==========================
  // 4. Mouse sparkle effect
  // ==========================
  let lastTime = 0; // track last star creation

  // container is already relative in CSS, so we can use it directly
  container.addEventListener('mousemove', function (e) {
    const now = Date.now();
    // throttle so it doesn't spam too many stars
    if (now - lastTime < 150) return;
    lastTime = now;

    const star = document.createElement('div');
    star.className = 'star';
    star.textContent = '★';

    // Mouse position relative to container
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + 'px';
    star.style.top = y + 'px';

    container.appendChild(star);

    // Clean up after animation
    setTimeout(() => star.remove(), 800);
  });
});












