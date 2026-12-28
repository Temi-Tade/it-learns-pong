// model.js
const MAX_PADDLE_X = 200; // canvas.width - pw

let weights = { ballX: 0, ballY: 0, hit: 0, bias: 0 };
const learningRate = 0.1;

function predict(ballX, ballY, hit) {
  const guess = (ballX / 300) * weights.ballX +
    (ballY / 200) * weights.ballY +
    hit * weights.hit +
    weights.bias;
  return Math.max(0, Math.min(MAX_PADDLE_X, guess * MAX_PADDLE_X));
}

function learn(ballX, ballY, hit, actualPaddleX) {
  const target = Math.max(0, Math.min(MAX_PADDLE_X, actualPaddleX)) / MAX_PADDLE_X;
  const guess = predict(ballX, ballY, hit) / MAX_PADDLE_X;
  const error = target - guess;
  
  weights.ballX += (ballX / 300) * error * learningRate;
  weights.ballY += (ballY / 200) * error * learningRate;
  weights.hit += hit * error * learningRate;
  weights.bias += error * learningRate;
}

export { predict, learn, weights };