let lastTime = 0; // track last star creation

const container = document.querySelector(".bg-wrapper");
container.style.position = "relative"; // ensure container is relative

// listen for mouse movement only inside the container
container.addEventListener("mousemove", function(e) {
    const now = Date.now();
    if (now - lastTime < 150) return; // limit creation rate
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

    // remove sparkle after 800ms
    setTimeout(() => star.remove(), 800);
});


