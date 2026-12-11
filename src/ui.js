export const ui = {
  scoreEl: null,
  timerEl: null,
  gameOverEl: null,
  restartBtn: null,
  msgEl: null,
};
export function initUI() {
  const app = document.getElementById('app') || document.body;
  const hud = document.createElement('div');
  hud.className = 'hud';
  const scoreEl = document.createElement('div');
  scoreEl.className = 'hud-item score';
  scoreEl.textContent = 'Orbs: 0';
  const timerEl = document.createElement('div');
  timerEl.className = 'hud-item timer';
  timerEl.textContent = 'Time: 60';
  hud.appendChild(scoreEl);
  hud.appendChild(timerEl);
  app.appendChild(hud);
  const msg = document.createElement('div');
  msg.className = 'hud-msg';
  msg.textContent = 'Drag the joystick to move • Collect green orbs • Avoid red';
  app.appendChild(msg);
  setTimeout(() => { msg.style.opacity = '0'; }, 3500);
  const over = document.createElement('div');
  over.id = 'game-over';
  over.className = 'game-over hidden';
  over.innerHTML = `<div class="card"><div class="over-title">Time's up!</div><div class="over-score">Orbs collected: <span id="final-score">0</span></div><button id="restart-btn" class="btn">Play again</button></div>`;
  app.appendChild(over);
  ui.scoreEl = scoreEl;
  ui.timerEl = timerEl;
  ui.gameOverEl = over;
  ui.restartBtn = over.querySelector('#restart-btn');
  ui.msgEl = msg;
}
export function updateUI(score, timeLeft) {
  if (ui.scoreEl) ui.scoreEl.textContent = `Orbs: ${score}`;
  if (ui.timerEl) ui.timerEl.textContent = `Time: ${Math.ceil(timeLeft)}`;
}
export function showGameOver(score) {
  if (!ui.gameOverEl) return;
  const span = ui.gameOverEl.querySelector('#final-score');
  if (span) span.textContent = score;
  ui.gameOverEl.classList.remove('hidden');
}
export function hideGameOver() {
  if (!ui.gameOverEl) return;
  ui.gameOverEl.classList.add('hidden');
}
