// game.js — the state and rules of one Word Reactor round.
// A round is a race against two clocks: the timer and the reactor's
// stability. Fuse fragments into real compound words to score and earn
// time; a wrong fusion shakes the reactor and breaks the streak.

import { dealGrid, fuse, refillGrid } from './words.js';

export const GRID_SIZE = 10;
export const START_TIME = 90; // seconds on the clock
export const TIME_BONUS = 2; // seconds earned per correct fusion
export const START_STABILITY = 5; // wrong fusions allowed before meltdown
export const MAX_STABILITY = 5;
export const TARGET_FUSIONS = 12; // fuse this many words to fully charge the reactor

export function createGame() {
  return {
    phase: 'title', // title | playing | over
    grid: [],
    selected: [], // indexes of the fragments the player picked (0, 1 or 2)
    score: 0,
    streak: 0,
    bestStreak: 0,
    fused: 0, // compound words fused this round
    wrong: 0, // wrong fusions this round
    timeLeft: START_TIME,
    stability: START_STABILITY,
    maxTier: 1, // harder fragments unlock as the streak grows
    lastFusion: null, // { word, points, ok } — the feedback the UI shows
    fusedWords: [], // the compound words found, in order
    overReason: '', // 'time' | 'meltdown' | 'charged' | ''
  };
}

/** Start a fresh round: new grid, full clock, full stability. */
export function startRound(game) {
  game.phase = 'playing';
  game.grid = dealGrid(GRID_SIZE, 1);
  game.selected = [];
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.fused = 0;
  game.wrong = 0;
  game.timeLeft = START_TIME;
  game.stability = START_STABILITY;
  game.maxTier = 1;
  game.lastFusion = null;
  game.fusedWords = [];
  game.overReason = '';
  return game;
}

function tierFor(streak) {
  if (streak >= 8) return 3;
  if (streak >= 4) return 2;
  return 1;
}

/** One second of clock. Returns true when the round just ended on time. */
export function tick(game) {
  if (game.phase !== 'playing') return false;
  game.timeLeft = Math.max(0, game.timeLeft - 1);
  if (game.timeLeft <= 0) {
    endRound(game, 'time');
    return true;
  }
  return false;
}

export function endRound(game, reason) {
  game.phase = 'over';
  game.overReason = reason;
  game.selected = [];
  return game;
}

/**
 * Pick (or unpick) the fragment at `index`. When two are picked, the
 * reactor tries the fusion at once and reports what happened.
 * Returns the fusion result, or null when only a selection changed.
 */
export function pick(game, index) {
  if (game.phase !== 'playing') return null;
  if (index < 0 || index >= game.grid.length) return null;
  const at = game.selected.indexOf(index);
  if (at >= 0) {
    game.selected.splice(at, 1);
    return null;
  }
  game.selected.push(index);
  if (game.selected.length < 2) return null;

  const [i, j] = game.selected;
  game.selected = [];
  const a = game.grid[i];
  const b = game.grid[j];
  const compound = fuse(a, b);
  if (compound) {
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.fused += 1;
    const points = compound.word.length * 10 + game.streak * 5;
    game.score += points;
    game.timeLeft = Math.min(START_TIME, game.timeLeft + TIME_BONUS);
    game.maxTier = tierFor(game.streak);
    game.fusedWords.push(compound.word);
    game.lastFusion = { word: compound.word, points, ok: true };
    // Remove the fused pair and deal fresh fragments in their place.
    const kept = game.grid.filter((_, k) => k !== i && k !== j);
    game.grid = refillGrid(kept, GRID_SIZE, game.maxTier);
    // The reactor is fully charged: the round is won.
    if (game.fused >= TARGET_FUSIONS) {
      endRound(game, 'charged');
    }
    return game.lastFusion;
  }

  game.streak = 0;
  game.wrong += 1;
  game.stability = Math.max(0, game.stability - 1);
  game.lastFusion = { word: `${a.text} + ${b.text}`, points: 0, ok: false };
  if (game.stability <= 0) {
    endRound(game, 'meltdown');
  }
  return game.lastFusion;
}

/** The share of the clock left, 0 to 1, for the timer bar. */
export function timeShare(game) {
  return Math.max(0, Math.min(1, game.timeLeft / START_TIME));
}

/** The share of stability left, 0 to 1, for the reactor meter. */
export function stabilityShare(game) {
  return Math.max(0, Math.min(1, game.stability / MAX_STABILITY));
}
