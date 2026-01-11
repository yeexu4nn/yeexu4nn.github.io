// =============================
// BASIC SETUP
// =============================
const pages = document.querySelectorAll(".flipbook .page");
const flipbook = document.getElementById("flipbook");
const spine = document.getElementById("bookSpine");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// We have 4 "locations":
// 1 = front cover
// 2 = pages 1 + 2
// 3 = pages 3 + 4
// 4 = back cover
let currentLocation = 1;
const maxLocation = 4;

// Map location -> which page indices are visible
// (based on your HTML order)
const layoutByLocation = {
  1: [0, null],   // front cover only (page index 0)
  2: [1, 2],      // pages 1 + 2
  3: [3, 4],      // pages 3 + 4
  4: [5, null]    // back cover only
};

// =============================
// POSITION SPINE (NO DELAY)
// =============================
function updateSpine() {
  if (!spine) return;

  // Always on top of pages
  spine.style.zIndex = "100";

  // Position based on "book state"
  if (currentLocation === 1) {
    // Front cover – spine slightly to left
    spine.style.left = "25%";
    spine.style.transform = "translateX(-100%)";
    spine.style.opacity = "1";
  } else if (currentLocation === 4) {
    // Back cover – spine slightly to right
    spine.style.left = "75%";
    spine.style.transform = "translateX(0)";
    spine.style.opacity = "1";
  } else {
    // Inside spreads – spine in the middle
    spine.style.left = "50%";
    spine.style.transform = "translateX(-50%)";
    spine.style.opacity = "1";
  }
}

// =============================
// RENDER CURRENT LOCATION
// (keeps your visual layout)
// =============================
function renderLocation(direction) {
  // Reset all pages
  pages.forEach((page) => {
    page.style.display = "none";
    page.style.left = "25%";
    page.style.zIndex = 1;
    page.style.transform = "rotateY(0deg)";
    page.classList.remove(
      "left-page",
      "right-page",
      "single-page",
      "flip-next",
      "flip-prev"
    );
  });

  const [leftIdx, rightIdx] = layoutByLocation[currentLocation];

  // Single-page states (front or back cover)
  if (leftIdx !== null && rightIdx === null) {
    const page = pages[leftIdx];
    page.style.display = "flex";
    page.style.left = "25%"; // centered
    page.style.zIndex = 10;
    page.classList.add("single-page");

    // Cover flip animation (optional)
    if (direction) {
      const isGoingToBackCover = currentLocation === 4 && direction === "next";
      const isGoingToFrontCover = currentLocation === 1 && direction === "prev";

      // Skip animation:
      // - 3→4 (to back cover)
      // - 2→1 (to front cover)
      if (!isGoingToBackCover && !isGoingToFrontCover) {
        const animClass = direction === "next" ? "flip-next" : "flip-prev";
        page.classList.add(animClass);

        page.addEventListener(
          "animationend",
          () => page.classList.remove("flip-next", "flip-prev"),
          { once: true }
        );
      }
    }
  }

  // Two-page spread states (inside)
  if (leftIdx !== null && rightIdx !== null) {
    const leftPage = pages[leftIdx];
    const rightPage = pages[rightIdx];

    // Left side
    leftPage.style.display = "flex";
    leftPage.style.left = "0%";
    leftPage.style.zIndex = 10;
    leftPage.classList.add("left-page");

    // Right side
    rightPage.style.display = "flex";
    rightPage.style.left = "50%";
    rightPage.style.zIndex = 10;
    rightPage.classList.add("right-page");

    // 3D flip on inside spreads
    if (direction) {
      [leftPage, rightPage].forEach((page) => {
        const animClass = direction === "next" ? "flip-next" : "flip-prev";
        page.classList.add(animClass);

        page.addEventListener(
          "animationend",
          () => page.classList.remove("flip-next", "flip-prev"),
          { once: true }
        );
      });
    }
  }

  // Enable/disable buttons at ends
  prevBtn.disabled = currentLocation === 1;
  nextBtn.disabled = currentLocation === maxLocation;
}

// =============================
// "OPEN" / "CLOSE" BOOK MOVEMENT
// (currently neutral but here if you want to tweak later)
// =============================
function openBook() {
  flipbook.style.transform = "translateX(0%)";
}

function closeBook(atBeginning) {
  if (atBeginning) {
    flipbook.style.transform = "translateX(0%)";
  } else {
    flipbook.style.transform = "translateX(0%)";
  }
}

// =============================
// BUTTON HANDLERS
// =============================
nextBtn.addEventListener("click", () => {
  if (currentLocation >= maxLocation) return;

  currentLocation++;

  if (currentLocation === 2) openBook();
  if (currentLocation === maxLocation) closeBook(false);

  // 👉 Move spine FIRST, then animate pages
  updateSpine();
  renderLocation("next");
});

prevBtn.addEventListener("click", () => {
  if (currentLocation <= 1) return;

  currentLocation--;

  if (currentLocation === 1) closeBook(true);
  if (currentLocation === maxLocation - 1) openBook();

  // 👉 Move spine FIRST, then animate pages
  updateSpine();
  renderLocation("prev");
});

// =============================
// INITIAL RENDER
// =============================
renderLocation();   // show front cover
updateSpine();      // correctly place spine

// =============================
// SPARKLE EFFECT
// =============================
const flipbookContainer = document.querySelector(".flipbook-container");

if (flipbookContainer) {
  let lastStarTime = 0; // track last star creation

  flipbookContainer.addEventListener("mousemove", (e) => {
    const now = Date.now();
    // throttle so it doesn't spam stars
    if (now - lastStarTime < 150) return;
    lastStarTime = now;

    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";

    // Mouse position relative to the flipbook container
    const rect = flipbookContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + "px";
    star.style.top = y + "px";

    flipbookContainer.appendChild(star);

    // Remove after animation
    setTimeout(() => star.remove(), 800);
  });
}






