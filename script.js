// Snake game with sound effects

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 400;

let gridSize = 20;
let snake = [{ x: 160, y: 160 }];
let dx = gridSize;
let dy = 0;
let food = { x: 0, y: 0 };
let score = 0;
let speed = 100;
let soundsEnabled = true;
let gameInterval;

const eatSound = new Audio('https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg');
const gameOverSound = new Audio('https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg');

function randomFood() {
  food.x = Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
  food.y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;
}

function drawSnake() {
  ctx.fillStyle = 'lime';
  snake.forEach(part => ctx.fillRect(part.x, part.y, gridSize - 2, gridSize - 2));
}

function drawFood() {
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x, food.y, gridSize - 2, gridSize - 2);
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    if (soundsEnabled) eatSound.play();
    randomFood();
  } else {
    snake.pop();
  }
}

function checkCollision() {
  const head = snake[0];
  if (
    head.x < 0 || head.x >= canvas.width ||
    head.y < 0 || head.y >= canvas.height ||
    snake.slice(1).some(part => part.x === head.x && part.y === head.y)
  ) {
    if (soundsEnabled) gameOverSound.play();
    clearInterval(gameInterval);
    alert('Game Over! Score: ' + score);
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  moveSnake();
  checkCollision();
  drawSnake();
  drawFood();
}

document.getElementById('startBtn').addEventListener('click', () => {
  snake = [{ x: 160, y: 160 }];
  dx = gridSize;
  dy = 0;
  score = 0;
  randomFood();
  clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, 1000 / (speed / 10));
});

document.getElementById('restartBtn').addEventListener('click', () => {
  snake = [{ x: 160, y: 160 }];
  dx = gridSize;
  dy = 0;
  score = 0;
  randomFood();
  clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, 1000 / (speed / 10));
});

document.getElementById('soundToggle').addEventListener('change', (e) => {
  soundsEnabled = e.target.checked;
});

document.getElementById('speedSlider').addEventListener('input', (e) => {
  speed = e.target.value;
  if (gameInterval) {
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 1000 / (speed / 10));
  }
});

document.getElementById('gridSizeLabel').addEventListener('click', () => {
  const newSize = parseInt(prompt('Enter grid size (10-40):', gridSize), 10);
  if (newSize >= 10 && newSize <= 40) {
    gridSize = newSize;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -gridSize; }
  else if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = gridSize; }
  else if (e.key === 'ArrowLeft' && dx === 0) { dx = -gridSize; dy = 0; }
  else if (e.key === 'ArrowRight' && dx === 0) { dx = gridSize; dy = 0; }
});
