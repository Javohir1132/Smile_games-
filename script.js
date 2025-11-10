const startBtn = document.getElementById("startBtn");
const cardsContainer = document.querySelector(".cards-container");
const levelSpan = document.getElementById("level");
const scoreSpan = document.getElementById("score");

let level = 1;
const totalLevels = 10;
let score = 0;
let smileCount = 3;
const cardCount = 16;
let smilePositions = [];
let canClick = false;

startBtn.addEventListener("click", startGame);

function startGame() {
  level = 1;
  score = 0;
  smileCount = 3;
  scoreSpan.textContent = score;
  levelSpan.textContent = level;
  startBtn.style.display = "none";
  startLevel();
}

function startLevel() {
  cardsContainer.innerHTML = "";
  smilePositions = [];
  levelSpan.textContent = level;

  const cards = [];
  canClick = false;

  for (let i = 0; i < cardCount; i++) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.index = i;
    cardsContainer.appendChild(card);
    cards.push(card);
  }

  const smilesThisLevel = Math.min(smileCount, cardCount);
  while (smilePositions.length < smilesThisLevel) {
    const pos = Math.floor(Math.random() * cardCount);
    if (!smilePositions.includes(pos)) {
      smilePositions.push(pos);
      cards[pos].textContent = "😊";
      cards[pos].classList.add("smile");
    }
  }

  const showTime = Math.max(2000 - (level * 100), 800);
  setTimeout(() => {
    smilePositions.forEach(pos => {
      cards[pos].textContent = "";
      cards[pos].classList.remove("smile");
    });
    canClick = true;
  }, showTime);

  cards.forEach(card => {
    card.addEventListener("click", () => {
      if (!canClick) return;

      const index = parseInt(card.dataset.index);
      if (smilePositions.includes(index) && !card.classList.contains("correct")) {
        card.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
      } else if (!card.classList.contains("correct")) {
        card.classList.add("wrong");
      }

      const foundSmile = cards.filter(c => c.classList.contains("correct")).length;
      if (foundSmile === smilesThisLevel) {
        canClick = false;
        setTimeout(() => {
          nextLevel();
        }, 1000);
      }
    });
  });
}

function nextLevel() {
  level++;
  if (level <= totalLevels) {
    smileCount++;
    startLevel();
  } else {
    alert(`🎉 Game over! You found ${score} smiles!`);
    startBtn.style.display = "block";
    cardsContainer.innerHTML = "";
  }
}
