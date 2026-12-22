const board = document.getElementById('board');
const ptsEl = document.getElementById('pts');
const clockEl = document.getElementById('clock');
const playBtn = document.getElementById('playBtn');

let points = 0;
let secondsLeft = 20;
let active = false;
let prevPit = -1;
let clockTimer;

// Create 9 pits
for (let i = 0; i < 9; i++) {
  const pit = document.createElement('div');
  pit.className = 'pit';
  pit.innerHTML = '<div class="critter">🐹</div>';
  pit.querySelector('.critter').addEventListener('mousedown', () => {
    if (!active || !pit.classList.contains('active')) return;
    points++;
    ptsEl.textContent = points;
    pit.classList.remove('active');
  });
  board.appendChild(pit);
}

const pits = document.querySelectorAll('.pit');

function popUp() {
  if (!active) return;
  let idx;
  do {
    idx = Math.floor(Math.random() * pits.length);
  } while (idx === prevPit);
  prevPit = idx;

  const pit = pits[idx];
  const stayTime = Math.random() * 600 + 400; // 400ms to 1000ms
  pit.classList.add('active');

  setTimeout(() => {
    pit.classList.remove('active');
    if (active) popUp();
  }, stayTime);
}

playBtn.addEventListener('click', () => {
  points = 0;
  secondsLeft = 20;
  active = true;
  ptsEl.textContent = points;
  clockEl.textContent = secondsLeft;
  playBtn.disabled = true;

  popUp();
  clockTimer = setInterval(() => {
    secondsLeft--;
    clockEl.textContent = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(clockTimer);
      active = false;
      playBtn.disabled = false;
      playBtn.textContent = 'Play Again';
    }
  }, 1000);
});
