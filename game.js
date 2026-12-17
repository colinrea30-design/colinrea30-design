let playerX = 200;
let trees = [];
let score = 0;
let gameOver = false;
let speed = 4;

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(220, 240, 255);

  // Snow
  fill(255);
  noStroke();
  for (let i = 0; i < 30; i++) {
    circle((i * 73) % 400, (i * 97 + frameCount * 3) % 600, 4);
  }

  if (gameOver) {
    fill(0);
    textAlign(CENTER);
    textSize(35);
    text("GAME OVER", 200, 250);
    textSize(20);
    text("Score: " + score, 200, 300);
    text("Press SPACE to restart", 200, 350);
    return;
  }

  // Movement
  if (keyIsDown(LEFT_ARROW)) playerX -= 6;
  if (keyIsDown(RIGHT_ARROW)) playerX += 6;

  playerX = constrain(playerX, 20, 380);

  // Snowboard
  fill(30, 100, 220);
  ellipse(playerX, 500, 18, 55);

  // Snowboarder
  fill(255, 80, 50);
  circle(playerX, 480, 25);

  fill(255, 220, 170);
  circle(playerX, 460, 18);

  // Create trees
  if (frameCount % 40 === 0) {
    trees.push({
      x: random(30, 370),
      y: -30
    });
  }

  // Draw trees
  for (let i = trees.length - 1; i >= 0; i--) {
    let tree = trees[i];

    tree.y += speed;

    fill(100, 60, 20);
    rect(tree.x - 5, tree.y, 10, 25);

    fill(0, 140, 60);
    triangle(
      tree.x - 25, tree.y + 10,
      tree.x + 25, tree.y + 10,
      tree.x, tree.y - 40
    );

    // Collision
    if (
      abs(playerX - tree.x) < 28 &&
      abs(480 - tree.y) < 40
    ) {
      gameOver = true;
    }

    // Remove trees
    if (tree.y > 650) {
      trees.splice(i, 1);
      score++;
    }
  }

  // Increase difficulty
  speed = 4 + score * 0.1;

  // Score
  fill(0);
  textSize(22);
  textAlign(LEFT);
  text("Score: " + score, 15, 30);
}

function keyPressed() {
  if (key === ' ' && gameOver) {
    playerX = 200;
    trees = [];
    score = 0;
    speed = 4;
    gameOver = false;
  }
}