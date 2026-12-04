// main.js — the entry point: builds the game, wires mouse and keyboard
// input, runs the clock, and offers a screenshot hook for the maker.
// Open the page normally to play. For a screenshot, add ?shot=start,
// ?shot=play or ?shot=end: the page then poses in that state, so the
// screenshots in screenshots/ are real renders of this code.

import { createGame, endRound, pick, startRound, tick } from './game.js';
import { render, renderOver, renderPlay, renderTitle } from './ui.js';
import { fuse } from './words.js';

const game = createGame();
let timer = null;

function stopTimer() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function startTimer() {
  stopTimer();
  timer = setInterval(() => {
    const ended = tick(game);
    render(game);
    if (ended) stopTimer();
  }, 1000);
}

function play() {
  startRound(game);
  render(game);
  startTimer();
}

function backToTitle() {
  stopTimer();
  game.phase = 'title';
  render(game);
}

// ---- input: click a tile, or press its number key (1-9, 0) ----
document.getElementById('grid').addEventListener('click', (event) => {
  const tile = event.target.closest('.tile');
  if (!tile) return;
  const result = pick(game, Number(tile.dataset.index));
  render(game);
  if (result && game.phase === 'over') stopTimer();
});

document.addEventListener('keydown', (event) => {
  if (game.phase !== 'playing') return;
  const key = event.key;
  if (key >= '0' && key <= '9') {
    const index = key === '0' ? 9 : Number(key) - 1;
    const result = pick(game, index);
    render(game);
    if (result && game.phase === 'over') stopTimer();
  }
});

document.getElementById('start-btn').addEventListener('click', play);
document.getElementById('again-btn').addEventListener('click', play);
document.getElementById('title-btn').addEventListener('click', backToTitle);

// ---- screenshot hook: pose the game for a screenshot ----
function pose(shot) {
  if (shot === 'start') {
    game.phase = 'title';
    renderTitle();
    return;
  }
  if (shot === 'play') {
    startRound(game);
    // Fuse three real pairs so the screen shows live feedback and words.
    for (let done = 0; done < 3; done++) {
      let fused = false;
      for (let i = 0; i < game.grid.length && !fused; i++) {
        for (let j = i + 1; j < game.grid.length && !fused; j++) {
          if (fuse(game.grid[i], game.grid[j])) {
            pick(game, i);
            pick(game, j);
            fused = true;
          }
        }
      }
      if (!fused) break;
    }
    game.timeLeft = 62;
    renderPlay(game);
    return;
  }
  if (shot === 'end') {
    startRound(game);
    game.score = 540;
    game.fused = 6;
    game.bestStreak = 4;
    game.fusedWords = ['sunflower', 'butterfly', 'rainbow', 'moonlight', 'starfish', 'bookworm'];
    game.lastFusion = { word: 'bookworm', points: 110, ok: true };
    endRound(game, 'time');
    renderOver(game);
  }
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  pose(shot);
} else {
  render(game);
}
