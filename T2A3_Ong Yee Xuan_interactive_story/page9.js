// ===============================
//  QUESTIONS
// ===============================
const questions = [
  {
    q: "Generative AI can be used to create:",
    options: {
      A: "Essays, images, voices, and videos",
      B: "Only cat memes",
      C: "Only school essays",
      D: "Nothing real — it’s all fake"
    },
    correct: "A",
    explanations: {
      A: "✔ Correct — Gen AI can make text, images, audio, and video that look human-made.",
      B: "✖ Not quite — It can make memes, but also serious content like deepfakes.",
      C: "✖ Too limited — It’s used for more than homework.",
      D: "✖ Misleading — AI content can look very real."
    }
  },
  {
    q: "Someone DM’s you asking for selfies to “edit a birthday video.” Why be cautious?",
    options: {
      A: "It’s cute",
      B: "They could be collecting face data",
      C: "It’s rude not to",
      D: "You should send more angles"
    },
    correct: "B",
    explanations: {
      A: "✖ Not enough info — cute framing doesn’t show intent.",
      B: "✔ Correct — face data can train deepfakes or manipulation.",
      C: "✖ Social pressure — safety > politeness.",
      D: "✖ Increases risk — more angles = more training data."
    }
  },
  {
    q: "New number sends a voice note claiming to be a relative needing urgent help.",
    options: {
      A: "Send money immediately",
      B: "Ask questions in chat",
      C: "Call the real contact directly",
      D: "Forward to group chat"
    },
    correct: "C",
    explanations: {
      A: "✖ High risk — urgency + money = classic scam pattern.",
      B: "✖ Weak verification — scammers can improvise.",
      C: "✔ Correct — verify using a trusted contact or known number.",
      D: "✖ Spreads info — forwarding exposes privacy and panic."
    }
  },
  {
    q: "A video of you “shouting at someone” goes viral. You never did that. Why pause?",
    options: {
      A: "You might have forgotten",
      B: "Deepfake + misinformation risk",
      C: "Fans are dramatic",
      D: "Just apologise anyway"
    },
    correct: "B",
    explanations: {
      A: "✖ False assumption — memory isn’t the core issue.",
      B: "✔ Correct — deepfakes and edited clips can spread faster than corrections.",
      C: "✖ Minimises risk — doesn’t explain manipulated media.",
      D: "✖ Apology ≠ solution — can validate misinformation."
    }
  },
  {
    q: "A stranger asks for private photos to keep “just between us.” What is this behaviour?",
    options: {
      A: "AI grooming / manipulation",
      B: "Online romance",
      C: "Fan service",
      D: "Validation"
    },
    correct: "A",
    explanations: {
      A: "✔ Correct — secrecy + pressure can be grooming, whether it’s a bot or a person.",
      B: "✖ Not automatically romance — consent and safety are missing.",
      C: "✖ Wrong context — secret, one-on-one pressure isn’t fan service.",
      D: "✖ Validation ≠ safety — manipulation often uses flattery."
    }
  }
];

// ===============================
//  STATE & DOM REFS
// ===============================
let index = 0;
let score = 0;
let answered = false;

const scorebar   = document.getElementById("scorebar");
const chatArea   = document.getElementById("chat-area");
const lumiReact  = document.getElementById("lumi-react");
const statusText = document.getElementById("status-text");
const nextBtn    = document.getElementById("nextBtn");

const correctSfx = document.getElementById("sfx-correct");
const wrongSfx   = document.getElementById("sfx-wrong");

// ===============================
//  SOUND HELPERS
// ===============================
function playCorrect() {
  if (!correctSfx) return;
  correctSfx.pause();
  correctSfx.currentTime = 0;
  correctSfx.play().catch(() => {});
}

function playWrong() {
  if (!wrongSfx) return;
  wrongSfx.pause();
  wrongSfx.currentTime = 0;
  wrongSfx.play().catch(() => {});
}

// ===============================
//  HELPERS
// ===============================
function updateScorebar() {
  const stars = "⭐".repeat(score) + "☆".repeat(5 - score);
  scorebar.textContent = `Score: ${score}/5  ${stars}`;
}

// ===============================
//  RENDER QUESTION (with typing)
// ===============================
function renderQuestion() {
  const q = questions[index];
  answered = false;

  updateScorebar();
  nextBtn.disabled = true;
  nextBtn.textContent = index === questions.length - 1 ? "See Results >" : "Next >";

  // typing state
  lumiReact.textContent = "⌨️ Lumi is typing…";
  statusText.textContent = "Lumi is thinking about the next question…";

  // show typing bubble
  chatArea.innerHTML = `
    <div class="lumi-bubble typing-bubble">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;

  // after a short delay, show real question
  setTimeout(() => {
    // restore normal text
    lumiReact.textContent = "🤔 Lumi: Read carefully and pick the safest option.";
    statusText.textContent = `Question ${index + 1} of ${questions.length}`;

    const answersHTML = Object.entries(q.options)
      .map(
        ([key, text]) =>
          `<button class="answer-btn" data-choice="${key}">
            ${key}) ${text}
          </button>`
      )
      .join("");

    chatArea.innerHTML = `
      <div class="lumi-bubble">
        Q${index + 1}: ${q.q}
      </div>
      <div class="answers">
        ${answersHTML}
      </div>
      <div id="explanations" class="explanations"></div>
    `;

    const buttons = chatArea.querySelectorAll(".answer-btn");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => handleAnswer(btn.dataset.choice));
    });
  }, 600); // typing delay
}

// ===============================
//  HANDLE ANSWER
// ===============================
function handleAnswer(choice) {
  if (answered) return;
  answered = true;

  const q = questions[index];
  const buttons = chatArea.querySelectorAll(".answer-btn");

  buttons.forEach(btn => {
    const key = btn.dataset.choice;
    btn.disabled = true;

    if (key === q.correct) {
      btn.classList.add("correct");
    } else if (key === choice) {
      btn.classList.add("wrong");
    }
  });

  if (choice === q.correct) {
    score++;
    playCorrect();  // play sound for correct answer

    lumiReact.textContent = "😊 Lumi: Nice catch! You spotted the safest move.";
    statusText.textContent = "Correct! That’s the safest choice.";
  } else {
    playWrong();    // play sound for wrong answer

    lumiReact.textContent = "😢 Lumi: Oof, that one was tricky. Let’s learn from it.";
    statusText.textContent = "Not the safest option — check the explanations below.";
  }

  updateScorebar();

  // Explanations block
  const explanationsDiv = document.getElementById("explanations");
  const explanationHTML = Object.entries(q.explanations)
    .map(([key, text]) => {
      let extraClass = "";
      if (key === q.correct) extraClass = "correct-ex";
      if (key === choice && choice !== q.correct) extraClass = "wrong-ex";
      return `<div class="ex-line ${extraClass}">${text}</div>`;
    })
    .join("");

  explanationsDiv.innerHTML = explanationHTML;

  nextBtn.disabled = false;
}

// ===============================
//  NEXT / RESULTS
// ===============================
nextBtn.addEventListener("click", () => {
  if (!answered) return;

  index++;
  if (index < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

// ===============================
//  CELEBRATION / STORM EFFECTS
// ===============================
function createOverlay() {
  // mount overlay on the quiz shell, not the whole body
  const shell = document.querySelector(".quiz-shell");
  if (!shell) return null;

  // if an old overlay is still around, remove it first
  const oldOverlay = shell.querySelector(".celebration-overlay");
  if (oldOverlay) {
    oldOverlay.remove();
  }

  const overlay = document.createElement("div");
  overlay.className = "celebration-overlay";
  shell.appendChild(overlay);

  // Clean up after ~4.5s
  setTimeout(() => {
    if (overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
  }, 4500);

  return overlay;
}

function triggerFlowerShower() {
  const overlay = createOverlay();
  if (!overlay) return;

  const count = 40;
  const flowerEmojis = ["✿", "❁", "🌸", "🌼"];

  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "flower";
    span.textContent = flowerEmojis[i % flowerEmojis.length];

    span.style.left = Math.random() * 100 + "%";
    span.style.animationDuration = (2 + Math.random() * 2) + "s";
    span.style.animationDelay = (Math.random() * 0.6) + "s";

    overlay.appendChild(span);
  }
}

function triggerStormShower() {
  const overlay = createOverlay();
  if (!overlay) return;

  const count = 45;
  for (let i = 0; i < count; i++) {
    const isBolt = Math.random() < 0.2;
    const span = document.createElement("span");

    if (isBolt) {
      span.className = "storm-bolt";
      span.textContent = "⚡";
    } else {
      span.className = "storm-drop";
      span.textContent = "💧";
    }

    span.style.left = Math.random() * 100 + "%";
    span.style.animationDuration = (2 + Math.random() * 1.5) + "s";
    span.style.animationDelay = (Math.random() * 0.5) + "s";

    overlay.appendChild(span);
  }
}

// ===============================
//  SHOW RESULTS
// ===============================
function showResults() {
  updateScorebar();

  const stars = score;
  const starDisplay = "⭐".repeat(stars) + "☆".repeat(5 - stars);

  const starTitles = [
    "0/5 Stars — Technically… that’s also data 🫠",
    "1/5 Stars — Offline for Training ⭐️",
    "2/5 Stars — Needs Backup ⭐️⭐️",
    "3/5 Stars — Rising Rookie ⭐️⭐️⭐️",
    "4/5 Stars — Bright Star ⭐️⭐️⭐️⭐️",
    "5/5 Stars — Spotlight Champ ✨"
  ];

  const starMessages = [
    "Come back after a quick refresh — Lumi believes in you!",
    "The internet almost got you this time 😅",
    "Try again! The online world can be tricky.",
    "Promising start, rookie!",
    "So close, you’ve got good instincts.",
    "You’re shining under the spotlight! You spotted every AI risk like a pro."
  ];

  let debutTitle = "";
  let debutMessage = "";

  if (stars >= 4) {
    triggerFlowerShower();
    debutTitle = "✨Stage-Ready Superstar! ✨";
    debutMessage =
      "You passed checks with flying colors! You spotted the fakes, protected your boundaries, and stayed calm under pressure.<br><br>Congratulations on your debut!<br>The spotlight is yours 💖🎤🌟";
    lumiReact.textContent = "🌟 Lumi: You debuted!! I’m so proud of you!";
  } else {
    triggerStormShower();
    debutTitle = "Needs More Practice";
    debutMessage =
      "Some AI tricks slipped past you this round. No worries — even idols have training phases!<br><br>Let’s try again before debut,<br>Lumi believes in you 💪";
    lumiReact.textContent = "💪 Lumi: Training phase! Let’s run the quiz again.";
  }

  chatArea.innerHTML = `
    <div class="results-wrapper">
      <div class="final-stars">${starDisplay}</div>
      <div class="final-tier"><strong>${starTitles[stars]}</strong></div>
      <div class="final-tier-msg">${starMessages[stars]}</div>
      <hr style="width:80%; border: none; border-top: 1px dashed #d182b8; margin: 10px 0;">
      <div class="final-debut-title"><strong>${debutTitle}</strong></div>
      <div class="final-debut-msg">${debutMessage}</div>
      <div class="results-actions">
        <button class="play-again-btn" onclick="restartQuiz()">Attempt Quiz Again</button>
        <button class="play-again-btn" onclick="restartStory()">Restart Story</button>
      </div>
    </div>
  `;

  statusText.textContent = "Quiz complete! See how you did and try again if you want.";
  nextBtn.style.display = "none";
}

// ===============================
//  RESTART
// ===============================
function restartQuiz() {
  index = 0;
  score = 0;
  answered = false;
  nextBtn.style.display = "inline-block";
  statusText.textContent = "Choose the safest reply.";
  lumiReact.textContent = "✨ Lumi: Round 2! You’ve got this.";
  renderQuestion();
}

function restartStory() {
  lumiReact.textContent = "🎬 Lumi: Back to the prologue! Let’s restart your journey.";
  setTimeout(() => {
    window.location.href = "page1.html";
  }, 2000);
}



// ===============================
//  INIT
// ===============================
window.onload = function () {
  renderQuestion();

  // ==========================
  //  SPARKLE EFFECT
  // ==========================
  const container = document.querySelector(".quiz-frame");
  if (!container) return;

  let lastTime = 0; // track last star creation

  container.addEventListener("mousemove", (e) => {
    const now = Date.now();
    // throttle so it doesn't spam stars
    if (now - lastTime < 150) return;
    lastTime = now;

    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";

    // Mouse position relative to quiz frame
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    star.style.left = x + "px";
    star.style.top = y + "px";

    container.appendChild(star);

    // Remove after animation
    setTimeout(() => star.remove(), 800);
  });
};













