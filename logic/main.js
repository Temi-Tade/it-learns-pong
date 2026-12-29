import { Element } from '../classes/class.js';
import { predict, learn, weights, propagateParams } from '../model/model.js';
import { gameConfig, selectGameConfig, updateConfig } from '../config/config.js';

// hit streak
let streak = 0;
let maxStreak = 0;

// model log data
let isHit = false;
let hit = 0;
let miss = 0;

// canvas config
canvas.width = 300;
canvas.height = 200;
const BALL_COLOR = "#FF5050";
const PADDLE_COLOR = "#4545FF";
const BG = "#101010";
const ctx = canvas.getContext("2d");
const FPS = 60;

// ball and paddle
const br = 7;
const pw = 100;
const ph = 7;

const ball = new Element(Math.floor(Math.random() * canvas.width - br), 0, BALL_COLOR);
const paddle = new Element((canvas.width / 2) - pw/ 2, (canvas.height - ph), PADDLE_COLOR);

// ball movement 
let bdx = 3;
let bdy = 3;

let isGameOver = false;

function clear() {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function gameOver() {
    isGameOver = true;
    console.log("game over");
}

function log(ballX, ballY, target, hit) {
  experience.querySelector("tbody").innerHTML += `
  <tr>
  <td>${ballX.toFixed(0)}</td>
  <td>${ballY.toFixed(0)}</td>
  <td>${target.toFixed(2)}</td>
  <td>${hit}</td></tr>`;
  
  experienceWrap.scrollTop = experienceWrap.scrollHeight;
}

function frame() {
  if (isGameOver) return;
  clear();

  ball.x += bdx;
  ball.y += bdy;

  // walls
  if (ball.x >= canvas.width - br) { ball.x = canvas.width - br; bdx = -bdx; }
  else if (ball.x <= br) { ball.x = br; bdx = -bdx; }
  if (ball.y <= br) { ball.y = br; bdy = -bdy; }

  const overlapsX = ball.x + br >= paddle.x && ball.x - br <= paddle.x + pw;
  const overlapsY = ball.y + br >= paddle.y && ball.y - br <= paddle.y + ph;

  if (bdy > 0 && overlapsX && overlapsY) {
    ball.y = paddle.y - br;
    bdy = -bdy;
    
    isHit = true;
    hit++;
    streak++;
    maxStreak = Math.max(maxStreak, streak);
    
    const guess = predict(ball.x, ball.y, +isHit);
    const target = ball.x - pw / 2;
    log(ball.x, target, guess, +isHit);
    learn(ball.x, ball.y, +isHit, target);
    updateConfig(hit, hit + miss, maxStreak);
  } else if (ball.y + br >= canvas.height) {
    ball.y = canvas.height - br;
    bdy = -bdy;
    
    isHit = false;
    miss++;
    maxStreak = Math.max(maxStreak, streak);
    streak = 0;
    
    const guess = predict(ball.x, ball.y, +isHit);
    const target = ball.x - pw / 2;
    log(ball.x, target, guess, +isHit);
    learn(ball.x, ball.y, +isHit, target);
    updateConfig(hit, hit + miss, maxStreak);
  }
  
  if (gameConfig.mode !== "teach") {
      if (bdy > 0) paddle.x = predict(ball.x, ball.y, +isHit);
      paddle.x = Math.max(0, Math.min(canvas.width - pw, paddle.x));
  }

  ball.renderArc(ctx, br);
  paddle.renderRect(ctx, pw, ph);
  setTimeout(frame, 1000 / FPS);
}

function start() {
	propagateParams();

	const startingWeights = {...weights};
	experienceWrap.style.display = "block";
	mode.innerHTML = `Learning Mode: ${gameConfig.mode} (Starting params: ballX: ${startingWeights.ballX}, ballY: ${startingWeights.ballY}, hit: ${startingWeights.hit}), bias: ${startingWeights.bias}`;
	
	setTimeout(frame, 1000/FPS);
}

function teachMode() {
    if (gameConfig.mode !== "teach") return;
    start();
    window.ontouchmove = function(e) {
        paddle.x = (e.touches[0].clientX / window.innerWidth) * canvas.width - pw/2;
        
        if (paddle.x <= 0) {
            paddle.x = 0;
        }
        if (paddle.x >= (canvas.width - pw)) {
            paddle.x = canvas.width - pw;
        }
    }
}

dumbBtn.onclick = function() {
	selectGameConfig("dumb");
	modalbg.style.display = "none";
	start();
}

teachBtn.onclick = function() {
	selectGameConfig("teach");
	teachMode();
	modalbg.style.display = "none";
}

randomBtn.onclick = function() {
	selectGameConfig("random");
	modalbg.style.display = "none";
	start();
}

window.ondblclick = function() {
	gameConfig.mode = "dumb";
	window.ontouchmove = () => false;
	alert("Model is now in control");
}

export { isHit };

// timing, pause, compare starting weights with current weights