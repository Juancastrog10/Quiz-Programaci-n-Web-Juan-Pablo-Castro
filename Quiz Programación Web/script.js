const words = ["messi", "ronaldo", "lamine", "mbappe", "palmer", "falcao"];
let selectedWord = "";
let hiddenWord = [];
let tries = 0;
let maxTries = 6;
let mistakes = [];

const wordDisplay = document.getElementById("word-display");
const triesDisplay = document.getElementById("tries");
const mistakesDisplay = document.getElementById("mistakes");
const message = document.getElementById("message");
const randomBtn = document.getElementById("random-btn");

function initGame() {
  selectedWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
  hiddenWord = Array(selectedWord.length).fill("_");
  tries = 0;
  mistakes = [];
  updateDisplay();
  message.textContent = "";
}

function updateDisplay() {
  wordDisplay.textContent = hiddenWord.join(" ");
  triesDisplay.textContent = `${tries}/${maxTries}`;
  mistakesDisplay.textContent = mistakes.join(", ") || "-";
}

function checkGameState() {
  if (hiddenWord.join("") === selectedWord) {
    message.textContent = "🎉 ¡Ganaste!";
  } else if (tries >= maxTries) {
    message.textContent = `💀 Game Over — era: ${selectedWord}`;
  }
}

randomBtn.addEventListener("click", initGame);

initGame();