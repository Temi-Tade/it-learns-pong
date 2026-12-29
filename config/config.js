import { weights } from '../model/model.js';

const gameConfig = {
	mode: undefined
};

function createModal(content) {
	modalbg.style.display = "grid";
	modal.innerHTML = content;
}

createModal(`
	<div id="configWrap">
	<h3>Select a Learning Mode</h3>
	<div>
		<div class="modeWrap">
		<button id="dumbBtn">Dumb</button>
		<small>Zero weights. Knows nothing.</small>
		</div>
		
		<div class="modeWrap">
		<button id="teachBtn">Teach</button>
		<small>You play first. Double-tap screen to hand over control.</small>
		</div>
		
		<div class="modeWrap">
		<button id="randomBtn">Random</button>
		<small>Starts with random weights.</small>
		</div>
	</div>
	</div>
`);

function selectGameConfig(config) {
	gameConfig.mode = config;
}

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

export { gameConfig, selectGameConfig, updateConfig };