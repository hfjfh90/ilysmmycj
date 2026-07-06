// =========================================================
// MONTHSARY SCRIPT — 3 POLAROID VERSION (walang music)
// =========================================================

// ---------- 1. FLOATING HEARTS (colorful) ----------
function spawnHeart() {
  var heart = document.createElement("div");
  heart.className = "heart";

  var emojis = ["💗", "💕", "💖", "💜", "🧡", "✨", "🌸"];
  var randomIndex = Math.floor(Math.random() * emojis.length);
  heart.textContent = emojis[randomIndex];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 16) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  document.body.appendChild(heart);
  setTimeout(removeHeart, 14000, heart);
}

function removeHeart(heart) {
  heart.remove();
}

setInterval(spawnHeart, 700);
for (var i = 0; i < 6; i++) {
  setTimeout(spawnHeart, i * 250);
}


// ---------- 2. BUKSAN ANG ENVELOPE ----------
function openEnvelope() {
  var envelope = document.getElementById("envelope");
  if (envelope.classList.contains("opened")) {
    return;
  }
  envelope.classList.add("opened");

  var rect = envelope.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

  setTimeout(showLetter, 550);
}

function showLetter() {
  var letterStage = document.getElementById("letterStage");
  letterStage.classList.add("show");
  letterStage.scrollIntoView({ behavior: "smooth", block: "center" });

  setTimeout(typeMessage, 500);
}

// isasara ang letter at ibabalik sa sarado ang envelope
function closeLetter() {
  var letterStage = document.getElementById("letterStage");
  var envelope = document.getElementById("envelope");

  letterStage.classList.remove("show");
  envelope.classList.remove("opened");

  prepareTypewriter();

  envelope.scrollIntoView({ behavior: "smooth", block: "center" });
}
// ---------- 3. MONTH COUNTER (OPTIONAL) ----------
var MONTHSARY_START_DATE = null; // e.g. "2026-01-05"

function updateMonthCounter() {
  if (!MONTHSARY_START_DATE) {
    return;
  }

  var startDate = new Date(MONTHSARY_START_DATE);
  var today = new Date();

  var monthsPassed = (today.getFullYear() - startDate.getFullYear()) * 12;
  monthsPassed = monthsPassed + (today.getMonth() - startDate.getMonth());

  if (today.getDate() < startDate.getDate()) {
    monthsPassed = monthsPassed - 1;
  }
  monthsPassed = monthsPassed + 1;
  if (monthsPassed < 1) {
    monthsPassed = 1;
  }

  var suffix = "th";
  if (monthsPassed % 100 < 11 || monthsPassed % 100 > 13) {
    if (monthsPassed % 10 === 1) { suffix = "st"; }
    if (monthsPassed % 10 === 2) { suffix = "nd"; }
    if (monthsPassed % 10 === 3) { suffix = "rd"; }
  }

  document.querySelector(".month-counter").textContent = monthsPassed + suffix + " Monthsary";
}

updateMonthCounter();

function createBackgroundHearts() {
  var emojis = ["💗", "💕", "💖", "💜", "🧡", "✨", "🌸"];
  var totalHearts = 22;

  for (var i = 0; i < totalHearts; i++) {
    var bgHeart = document.createElement("div");
    bgHeart.className = "bg-heart";

    var randomIndex = Math.floor(Math.random() * emojis.length);
    bgHeart.textContent = emojis[randomIndex];

    bgHeart.style.left = Math.random() * 100 + "vw";
    bgHeart.style.fontSize = (8 + Math.random() * 8) + "px";

    var duration = 10 + Math.random() * 10;
    bgHeart.style.animationDuration = duration + "s";

    // negative delay para iba-iba ang posisyon nila agad
    // sa simula, hindi sabay-sabay lalabas mula ibaba
    bgHeart.style.animationDelay = "-" + (Math.random() * duration) + "s";

    document.body.appendChild(bgHeart);
  }
}

createBackgroundHearts();

function createFloatingPhotos() {
  var photoFiles = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
  var totalPhotos = 6;

  for (var i = 0; i < totalPhotos; i++) {
    var bgPhoto = document.createElement("div");
    bgPhoto.className = "bg-photo";

    var img = document.createElement("img");
    var randomIndex = Math.floor(Math.random() * photoFiles.length);
    img.src = photoFiles[randomIndex];
    bgPhoto.appendChild(img);

    bgPhoto.style.left = Math.random() * 90 + "vw";

    var duration = 14 + Math.random() * 10;
    bgPhoto.style.animationDuration = duration + "s";
    bgPhoto.style.animationDelay = "-" + (Math.random() * duration) + "s";

    document.body.appendChild(bgPhoto);
  }
}

createFloatingPhotos();

// ---------- 4. CONFETTI BURST (isang beses lang pag-open) ----------
function burstConfetti(originX, originY) {
  var colors = ["#FF6FA5", "#A66FFF", "#FFB86B", "#ff9ec7", "#c9a8ff"];
  var totalPieces = 30;

  for (var i = 0; i < totalPieces; i++) {
    var piece = document.createElement("div");
    piece.className = "confetti";

    piece.style.left = originX + "px";
    piece.style.top = originY + "px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];

    var angle = Math.random() * Math.PI * 2;
    var distance = 60 + Math.random() * 140;
    var tx = Math.cos(angle) * distance;
    var ty = Math.sin(angle) * distance - 40;
    var rot = (Math.random() * 720 - 360) + "deg";

    piece.style.setProperty("--tx", tx + "px");
    piece.style.setProperty("--ty", ty + "px");
    piece.style.setProperty("--rot", rot);

    document.body.appendChild(piece);
    removeConfettiLater(piece);
  }
}

function removeConfettiLater(piece) {
  setTimeout(function () {
    piece.remove();
  }, 1200);
}


// ---------- 5. TYPEWRITER MESSAGE REVEAL ----------
var letterMessageEl = document.querySelector(".letter-message");
var originalMessageText = letterMessageEl.textContent;
var typewriterIndex = 0;
var typewriterTimer = null;

function prepareTypewriter() {
  clearTimeout(typewriterTimer);
  typewriterIndex = 0;
  letterMessageEl.textContent = "";
}

function typeMessage() {
  var speed = 22;

  function typeNextChar() {
    if (typewriterIndex < originalMessageText.length) {
      letterMessageEl.textContent += originalMessageText.charAt(typewriterIndex);
      typewriterIndex = typewriterIndex + 1;
      typewriterTimer = setTimeout(typeNextChar, speed);
    }
  }

  typeNextChar();
}

prepareTypewriter();


// ---------- 7. COUNTDOWN NG ARAW (sa ilalim ng calendar) ----------
var RELATIONSHIP_START_DATE = "2026-07-07"; // palitan ng petsa niyo, YYYY-MM-DD

function updateCountdown() {
  var startDate = new Date(RELATIONSHIP_START_DATE);
  var today = new Date();

  var msPerDay = 1000 * 60 * 60 * 24;
  var daysPassed = Math.floor((today - startDate) / msPerDay);

  var countdownEl = document.getElementById("calCountdown");

  if (daysPassed < 0) {
    countdownEl.textContent = Math.abs(daysPassed) + " araw na lang! 💕";
  } else {
    countdownEl.textContent = daysPassed + " araw na tayo 💕";
  }
}

updateCountdown();