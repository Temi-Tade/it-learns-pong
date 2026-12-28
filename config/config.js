import { weights } from '../model/model.js';

function updateConfig(hit, attempt, streak) {
	config.innerHTML = `
	<p>
	<span>Ball X Weight: ${weights.ballX.toFixed(2)}</span>
	<span>Ball Y Weight: ${weights.ballY.toFixed(2)}</span>
	<span>Hit Weight: ${weights.hit.toFixed(2)}</span>
	<span>Bias: ${weights.bias.toFixed(2)}</span>
	<span>Hits: ${hit}</span>
	<span>Hit Rate: ${((hit / attempt) * 100).toFixed(2)}%</span>
	<span>Attempts: ${attempt}</span>
	<span>Max streak: ${streak}</span>
	</p>
	`;
}

export { updateConfig }