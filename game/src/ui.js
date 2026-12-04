// ui.js — everything the player sees: the three screens (title, play,
// game over), the fragment grid, the clock, the reactor meter and the
// fusion feedback. The UI never holds game rules; it only renders the
// state game.js owns, so a screenshot always shows the real game.

import { stabilityShare, TARGET_FUSIONS, timeShare } from './game.js';

const $ = (id) => document.getElementById(id);

function show(id) {
  for (const name of ['screen-title', 'screen-play', 'screen-over']) {
    $(name).classList.toggle('hidden', name !== id);
  }
}

function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Draw the fragment grid: one glowing tile per fragment, numbered 1-0. */
function renderGrid(game) {
  const grid = $('grid');
  grid.innerHTML = '';
  game.grid.forEach((frag, i) => {
    const tile = document.createElement('button');
    tile.className = 'tile';
    tile.type = 'button';
    tile.dataset.index = String(i);
    if (game.selected.includes(i)) tile.classList.add('selected');
    const key = document.createElement('span');
    key.className = 'tile-key';
    key.textContent = String((i + 1) % 10);
    const word = document.createElement('span');
    word.className = 'tile-word';
    word.textContent = frag.text;
    tile.appendChild(key);
    tile.appendChild(word);
    grid.appendChild(tile);
  });
}

function renderMeters(game) {
  $('time-text').textContent = fmtTime(game.timeLeft);
  $('time-bar').style.width = `${Math.round(timeShare(game) * 100)}%`;
  $('time-bar').classList.toggle('low', game.timeLeft <= 15);
  $('stability-text').textContent = `${game.stability} / 5`;
  $('stability-bar').style.width = `${Math.round(stabilityShare(game) * 100)}%`;
  $('stability-bar').classList.toggle('low', game.stability <= 2);
  $('score-text').textContent = String(game.score);
  $('streak-text').textContent = game.streak > 1 ? `x${game.streak} streak` : '';
  $('fused-text').textContent = `${game.fused} / ${TARGET_FUSIONS} fused`;
}

function renderFeedback(game) {
  const el = $('feedback');
  const f = game.lastFusion;
  if (!f) {
    el.textContent = 'Pick two fragments to fuse them.';
    el.className = 'feedback idle';
    return;
  }
  if (f.ok) {
    el.textContent = `${f.word.toUpperCase()}! +${f.points} points`;
    el.className = 'feedback good';
  } else {
    el.textContent = `"${f.word}" is not a word — reactor unstable!`;
    el.className = 'feedback bad';
  }
}

function renderWords(game) {
  const el = $('fused-words');
  el.innerHTML = '';
  for (const w of game.fusedWords.slice(-8)) {
    const chip = document.createElement('span');
    chip.className = 'word-chip';
    chip.textContent = w;
    el.appendChild(chip);
  }
}

export function renderTitle() {
  show('screen-title');
}

export function renderPlay(game) {
  show('screen-play');
  renderGrid(game);
  renderMeters(game);
  renderFeedback(game);
  renderWords(game);
}

export function renderOver(game) {
  show('screen-over');
  $('final-score').textContent = String(game.score);
  $('final-fused').textContent = String(game.fused);
  $('final-streak').textContent = String(game.bestStreak);
  $('final-words').textContent =
    game.fusedWords.length > 0 ? game.fusedWords.join(' · ') : 'No words fused — try again!';
  $('over-reason').textContent =
    game.overReason === 'meltdown'
      ? 'The reactor melted down — too many wrong fusions.'
      : game.overReason === 'charged'
        ? 'Reactor fully charged — 12 words fused! You win.'
        : 'Time ran out — the reactor powered down.';
}

export function render(game) {
  if (game.phase === 'title') renderTitle();
  else if (game.phase === 'playing') renderPlay(game);
  else renderOver(game);
}
