# it-learns-pong

A single neuron learns to play Pong from scratch. No libraries, no datasets, no generations. Just numbers under the hood.

The ball drops from a random X at the top of the canvas. The model predicts where the paddle should be, gets it wrong, adjusts its weights, and tries again. One ball at a time.

## How it works

This is online regression: predict a number, learn from one example at a time as it arrives.

Inputs (normalized to 0-1):
- Ball X / canvas width
- Ball Y / canvas height
- Previous hit (0 or 1)

Output:
- Predicted paddle X position

Target (where the paddle should be):
target = ballX - 50  // center the ball on a 100px paddle

Learning loop:
```javascript
guess = ballX * w1 + ballY * w2 + hit * w3 + bias
error = target - guess
weights += learningRate * error * input
```

Guess is logged before learning, so the table shows the guess that actually played.

## What it learned

It was given 3 inputs. It figured out 2 of them are useless.

In one test:
- Ball X weight: 0.27 → 0.95, climbing toward 1
- Ball Y weight: 0.17 → 0.05, decaying to 0
- Hit weight: decaying to 0
- Bias: 0.18 → 0.05

Ball Y is always ~186 at hit time and previous hit tells you nothing about the next random X, so the model learned to ignore them. Feature selection, automatically.

## Results

Early on it only hit central balls and missed corners. Guess range was compressed toward the center because the Ball X weight was too small to reach the extremes.

Around weight 0.87, it finally reached the corners and the streak exploded:

- Attempt 100: weight 0.75, max streak 3
- Attempt 133: weight 0.87, max streak 6
- Attempt 140: weight 0.91, max streak 13
- Attempt 151: weight 0.95, max streak 24

After that it virtually never missed. Fuck it, we ball.

## Notes

- No activation function. Classification (pass/fail) needs sigmoid to output 0-1. Regression (paddle position) needs the raw number.
- No generations. That's genetic algorithms with a population. This is one model doing gradient descent live.
- Attempts = hits + misses. Each ball is one training step.

AI is not alien tech. The math has always been there, we just have better compute and data.