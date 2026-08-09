
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const hint = document.getElementById("hint");
const message = document.getElementById("message");

let noCount = 0;

function moveNo() {
  noCount++;

  const maxX = Math.max(40, window.innerWidth * 0.34);
  const maxY = 120;
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = "50%";
  noBtn.style.top = "50%";
  noBtn.style.transform =
    `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;

  const texts = [
    "Hehe... try again! 🐾",
    "Nope! 😼",
    "You can't catch me! 💨",
    "Are you sure? 🥺",
    "Nice try! 💗",
    "The cat says YES! 🐱"
  ];

  hint.textContent = texts[Math.min(noCount - 1, texts.length - 1)];
}

noBtn.addEventListener("mouseenter", moveNo);

noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNo();
});

noBtn.addEventListener("click", moveNo);

yesBtn.addEventListener("click", () => {
  message.classList.add("show");
  hint.textContent = "BEST. ANSWER. EVER. 💕";
  noBtn.style.display = "none";
  yesBtn.textContent = "♡ YAY!! ♡";
  yesBtn.style.transform = "scale(1.12)";

  for (let i = 0; i < 28; i++) {
    setTimeout(() => makeHeart(true), i * 70);
  }
});

function makeHeart(burst = false) {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.textContent = ["💗", "💕", "💖", "♡", "🌸"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration =
    (burst ? 2 + Math.random() * 2 : 4 + Math.random() * 5) + "s";
  heart.style.fontSize = 18 + Math.random() * 18 + "px";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(() => makeHeart(false), 700);
