let car = document.getElementById("car");
let game = document.getElementById("game");
let score = document.getElementById("score");
let gameOverText = document.getElementById("gameOver");

let move = 175;
let gameOver = false;
let scoreCount = 0;

// Move car
document.addEventListener("keydown", (e) => {
  if (!gameOver) {
    if (e.key === "ArrowLeft" && move > 0) move -= 20;
    if (e.key === "ArrowRight" && move < 350) move += 20;
    car.style.left = move + "px";
  }
});

// Create road lines
for (let i = 0; i < 5; i++) {
  let line = document.createElement("div");
  line.classList.add("roadLine");
  line.style.top = i * 150 + "px";
  game.appendChild(line);
}

let lines = document.querySelectorAll(".roadLine");

// Create enemy
let enemy = document.createElement("div");
enemy.classList.add("enemy");
enemy.style.left = Math.floor(Math.random() * 350) + "px";
game.appendChild(enemy);

// Game loop
function playGame() {
  if (!gameOver) {
    lines.forEach(line => {
      line.style.top = (line.offsetTop + 5) + "px";
      if (line.offsetTop > 600) line.style.top = "-100px";
    });

    enemy.style.top = (enemy.offsetTop + 5) + "px";

    if (enemy.offsetTop > 600) {
      enemy.style.top = "-120px";
      enemy.style.left = Math.floor(Math.random() * 350) + "px";
      scoreCount++;
      score.innerHTML = "Score: " + scoreCount;
    }

    // Check collision
    if (
      enemy.offsetTop + 90 > car.offsetTop &&
      enemy.offsetTop < car.offsetTop + 90 &&
      enemy.offsetLeft < car.offsetLeft + 50 &&
      enemy.offsetLeft + 50 > car.offsetLeft
    ) {
      gameOver = true;
      gameOverText.style.display = "block";
    }

    requestAnimationFrame(playGame);
  }
}

playGame();