let gameState = 0; // 0 = npc crouching, 1 = boss fight, 2 = you died, 3 = you won
let npcImage, bossImage, deathImage, winImage;
let bossX, bossY, bossSize;

function preload() {
  // You'll need to add these images to your project folder
  npcImage = loadImage('npc_crouching.png');
  bossImage = loadImage('boss_standing.png'); 
  deathImage = loadImage('you_died.png');
  winImage = loadImage('you_won.png'); // Changed to you_won.png
}

function setup() {
  createCanvas(800, 600);
  
  // Boss hitbox area (adjust based on your boss image)
  bossX = width/2;
  bossY = height/2;
  bossSize = 200;
}

function draw() {
  background(0);
  
  if (gameState == 0) {
    // Show NPC crouching
    image(npcImage, 0, 0, width, height);
    
    // Instructions
    fill(255);
    textSize(24);
    textAlign(CENTER);
    text("Click totalk to baldy", width/2, height - 50);
    
  } else if (gameState == 1) {
    // Boss fight mode
    image(bossImage, 0, 0, width, height);
    
    // Draw boss health bar
    fill(255, 0, 0);
    rect(50, 50, 300, 30);
    fill(255);
    textSize(16);
    text("Patches", 60, 45);
    
    // Change cursor to sword (visual indicator)
    cursor('crosshair');
    
    // Instructions
    fill(255);
    textSize(20);
    textAlign(CENTER);
    text("could this be strong foe? try piercing", width/2, height - 50);
    
  } else if (gameState == 2) {
    // You died
    image(deathImage, 0, 0, width, height);
    
    fill(255);
    textSize(32);
    textAlign(CENTER);
    text("Click to restart", width/2, height - 50);
    
  } else if (gameState == 3) {
    // You won - with background image
    image(winImage, 0, 0, width, height);
    
    // Victory text at top
    fill(255, 215, 0); // Gold text
    stroke(0);
    strokeWeight(3);
    textSize(48);
    textAlign(CENTER);
    text("COWARD?!", width/2, 80);
    noStroke();
  }
}

function mousePressed() {
  if (gameState == 0) {
    // Talk to NPC -> start boss fight
    gameState = 1;
    
  } else if (gameState == 1) {
    // Check if clicked on boss
    let distance = dist(mouseX, mouseY, bossX, bossY);
    
    if (distance < bossSize) {
      // Hit the boss!
      gameState = 3;
    } else {
      // Missed - you died
      gameState = 2;
    }
    
    cursor('arrow'); // Reset cursor
    
  } else if (gameState == 2 || gameState == 3) {
    // Restart game
    gameState = 0;
  }
}