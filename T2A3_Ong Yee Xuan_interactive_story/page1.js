let lastTime = 0; // track last star creation

const container = document.querySelector(".bg-wrapper");
container.style.position = "relative"; // make sure container is relative

container.addEventListener("mousemove", function(e) {
    const now = Date.now();
    if (now - lastTime < 150) return;
    lastTime = now;

    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";

    // Calculate mouse position relative to container
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + "px";
    star.style.top = y + "px";

    container.appendChild(star);

    setTimeout(() => star.remove(), 800);
});







