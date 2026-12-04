// words.js — the compound-word dictionary and the fragment pool.
// Word Reactor fuses two fragments into one real compound word, so every
// compound here is a pair of fragments (a, b) that join into `word`.
// The pool is split into tiers: tier 1 compounds are short and common,
// tier 3 compounds are longer and rarer. The game draws harder tiers as
// the player's streak grows, so the wordplay stays fresh.

export const COMPOUNDS = [
  // Tier 1 — short, everyday compounds.
  { a: 'sun', b: 'flower', word: 'sunflower', tier: 1 },
  { a: 'butter', b: 'fly', word: 'butterfly', tier: 1 },
  { a: 'rain', b: 'bow', word: 'rainbow', tier: 1 },
  { a: 'moon', b: 'light', word: 'moonlight', tier: 1 },
  { a: 'star', b: 'fish', word: 'starfish', tier: 1 },
  { a: 'book', b: 'worm', word: 'bookworm', tier: 1 },
  { a: 'snow', b: 'man', word: 'snowman', tier: 1 },
  { a: 'fire', b: 'fly', word: 'firefly', tier: 1 },
  { a: 'lady', b: 'bug', word: 'ladybug', tier: 1 },
  { a: 'sea', b: 'horse', word: 'seahorse', tier: 1 },
  { a: 'jelly', b: 'fish', word: 'jellyfish', tier: 1 },
  { a: 'dragon', b: 'fly', word: 'dragonfly', tier: 1 },
  { a: 'honey', b: 'bee', word: 'honeybee', tier: 1 },
  { a: 'water', b: 'fall', word: 'waterfall', tier: 1 },
  { a: 'sun', b: 'set', word: 'sunset', tier: 1 },
  { a: 'sun', b: 'rise', word: 'sunrise', tier: 1 },
  { a: 'star', b: 'light', word: 'starlight', tier: 1 },
  { a: 'fire', b: 'work', word: 'firework', tier: 1 },
  { a: 'key', b: 'board', word: 'keyboard', tier: 1 },
  { a: 'black', b: 'board', word: 'blackboard', tier: 1 },
  { a: 'note', b: 'book', word: 'notebook', tier: 1 },
  { a: 'text', b: 'book', word: 'textbook', tier: 1 },
  { a: 'home', b: 'work', word: 'homework', tier: 1 },
  { a: 'foot', b: 'ball', word: 'football', tier: 1 },
  { a: 'base', b: 'ball', word: 'baseball', tier: 1 },
  { a: 'basket', b: 'ball', word: 'basketball', tier: 1 },
  { a: 'snow', b: 'ball', word: 'snowball', tier: 1 },
  { a: 'snow', b: 'flake', word: 'snowflake', tier: 1 },
  { a: 'rain', b: 'drop', word: 'raindrop', tier: 1 },
  { a: 'rain', b: 'coat', word: 'raincoat', tier: 1 },
  { a: 'wind', b: 'mill', word: 'windmill', tier: 1 },
  // Tier 2 — food, home and everyday objects.
  { a: 'water', b: 'melon', word: 'watermelon', tier: 2 },
  { a: 'straw', b: 'berry', word: 'strawberry', tier: 2 },
  { a: 'blue', b: 'berry', word: 'blueberry', tier: 2 },
  { a: 'black', b: 'berry', word: 'blackberry', tier: 2 },
  { a: 'rasp', b: 'berry', word: 'raspberry', tier: 2 },
  { a: 'cran', b: 'berry', word: 'cranberry', tier: 2 },
  { a: 'pine', b: 'apple', word: 'pineapple', tier: 2 },
  { a: 'grape', b: 'fruit', word: 'grapefruit', tier: 2 },
  { a: 'pass', b: 'word', word: 'password', tier: 2 },
  { a: 'key', b: 'word', word: 'keyword', tier: 2 },
  { a: 'foot', b: 'print', word: 'footprint', tier: 2 },
  { a: 'finger', b: 'print', word: 'fingerprint', tier: 2 },
  { a: 'hand', b: 'shake', word: 'handshake', tier: 2 },
  { a: 'hand', b: 'cuff', word: 'handcuff', tier: 2 },
  { a: 'hand', b: 'made', word: 'handmade', tier: 2 },
  { a: 'hand', b: 'writing', word: 'handwriting', tier: 2 },
  { a: 'type', b: 'writer', word: 'typewriter', tier: 2 },
  { a: 'news', b: 'paper', word: 'newspaper', tier: 2 },
  { a: 'news', b: 'stand', word: 'newsstand', tier: 2 },
  { a: 'book', b: 'mark', word: 'bookmark', tier: 2 },
  { a: 'book', b: 'shelf', word: 'bookshelf', tier: 2 },
  { a: 'book', b: 'case', word: 'bookcase', tier: 2 },
  { a: 'cup', b: 'cake', word: 'cupcake', tier: 2 },
  { a: 'pan', b: 'cake', word: 'pancake', tier: 2 },
  { a: 'cheese', b: 'cake', word: 'cheesecake', tier: 2 },
  { a: 'moon', b: 'cake', word: 'mooncake', tier: 2 },
  { a: 'birth', b: 'day', word: 'birthday', tier: 2 },
  { a: 'every', b: 'day', word: 'everyday', tier: 2 },
  { a: 'every', b: 'one', word: 'everyone', tier: 2 },
  { a: 'every', b: 'thing', word: 'everything', tier: 2 },
  // Tier 3 — longer words and trickier pairs.
  { a: 'some', b: 'one', word: 'someone', tier: 3 },
  { a: 'some', b: 'thing', word: 'something', tier: 3 },
  { a: 'any', b: 'one', word: 'anyone', tier: 3 },
  { a: 'any', b: 'thing', word: 'anything', tier: 3 },
  { a: 'every', b: 'where', word: 'everywhere', tier: 3 },
  { a: 'some', b: 'where', word: 'somewhere', tier: 3 },
  { a: 'no', b: 'where', word: 'nowhere', tier: 3 },
  { a: 'any', b: 'where', word: 'anywhere', tier: 3 },
  { a: 'under', b: 'ground', word: 'underground', tier: 3 },
  { a: 'under', b: 'stand', word: 'understand', tier: 3 },
  { a: 'over', b: 'come', word: 'overcome', tier: 3 },
  { a: 'over', b: 'look', word: 'overlook', tier: 3 },
  { a: 'over', b: 'take', word: 'overtake', tier: 3 },
  { a: 'out', b: 'come', word: 'outcome', tier: 3 },
  { a: 'out', b: 'side', word: 'outside', tier: 3 },
  { a: 'in', b: 'side', word: 'inside', tier: 3 },
  { a: 'up', b: 'stairs', word: 'upstairs', tier: 3 },
  { a: 'down', b: 'stairs', word: 'downstairs', tier: 3 },
  { a: 'back', b: 'pack', word: 'backpack', tier: 3 },
  { a: 'back', b: 'bone', word: 'backbone', tier: 3 },
  { a: 'back', b: 'ground', word: 'background', tier: 3 },
  { a: 'fore', b: 'ground', word: 'foreground', tier: 3 },
  { a: 'play', b: 'ground', word: 'playground', tier: 3 },
  { a: 'camp', b: 'ground', word: 'campground', tier: 3 },
  { a: 'bath', b: 'room', word: 'bathroom', tier: 3 },
  { a: 'bed', b: 'room', word: 'bedroom', tier: 3 },
  { a: 'class', b: 'room', word: 'classroom', tier: 3 },
  { a: 'sun', b: 'room', word: 'sunroom', tier: 3 },
  { a: 'earth', b: 'quake', word: 'earthquake', tier: 3 },
  { a: 'rain', b: 'storm', word: 'rainstorm', tier: 3 },
];

// A fragment is one half of a compound: { text, compound } where compound
// is the compound it belongs to. Two fragments fuse when they are the two
// halves of the same compound, in either order.

/** All fragments that appear in the dictionary, each with its compound. */
export function allFragments() {
  const out = [];
  for (const c of COMPOUNDS) {
    out.push({ text: c.a, compound: c });
    out.push({ text: c.b, compound: c });
  }
  return out;
}

/** The compound formed by fragments x and y, or null when they do not fuse. */
export function fuse(x, y) {
  if (!x || !y || x.text === y.text) return null;
  for (const c of COMPOUNDS) {
    if ((c.a === x.text && c.b === y.text) || (c.a === y.text && c.b === x.text)) {
      return c;
    }
  }
  return null;
}

/** True when the grid holds at least one pair of fragments that fuse. */
export function gridHasPair(fragments) {
  for (let i = 0; i < fragments.length; i++) {
    for (let j = i + 1; j < fragments.length; j++) {
      if (fuse(fragments[i], fragments[j])) return true;
    }
  }
  return false;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickCompounds(count, maxTier) {
  const pool = shuffle(COMPOUNDS.filter((c) => c.tier <= maxTier));
  return pool.slice(0, count);
}

/**
 * Deal a fresh grid of `size` fragments.
 * The grid always holds whole compound pairs (both halves present) plus a
 * few decoys: fragments whose partner is nowhere in the grid, so the player
 * must tell a real pair from a tempting dead end.
 */
export function dealGrid(size, maxTier) {
  const pairs = Math.max(2, Math.floor(size / 2) - 1);
  const chosen = pickCompounds(pairs, maxTier);
  const grid = [];
  for (const c of chosen) {
    grid.push({ text: c.a, compound: c });
    grid.push({ text: c.b, compound: c });
  }
  // Decoys: one half of a compound whose other half stays out of the grid.
  const inGrid = new Set(grid.map((f) => f.text));
  const decoyPool = shuffle(
    allFragments().filter((f) => !inGrid.has(f.text)),
  );
  while (grid.length < size && decoyPool.length > 0) {
    const d = decoyPool.pop();
    if (!inGrid.has(d.text)) {
      grid.push({ text: d.text, compound: d.compound });
      inGrid.add(d.text);
    }
  }
  return shuffle(grid).slice(0, size);
}

/**
 * Refill the grid after a successful fusion removed two fragments.
 * Adds two fresh fragments (a whole new pair when one is due, else decoys),
 * then guarantees the grid still holds at least one fusible pair.
 */
export function refillGrid(grid, size, maxTier) {
  const inGrid = new Set(grid.map((f) => f.text));
  const fresh = pickCompounds(1, maxTier)[0];
  const added = [];
  if (fresh && !inGrid.has(fresh.a) && !inGrid.has(fresh.b)) {
    added.push({ text: fresh.a, compound: fresh });
    added.push({ text: fresh.b, compound: fresh });
  } else {
    const decoyPool = shuffle(
      allFragments().filter((f) => !inGrid.has(f.text)),
    );
    while (added.length < 2 && decoyPool.length > 0) {
      const d = decoyPool.pop();
      if (!inGrid.has(d.text)) {
        added.push({ text: d.text, compound: d.compound });
        inGrid.add(d.text);
      }
    }
  }
  const next = shuffle(grid.concat(added)).slice(0, size);
  // Never leave the player with no possible fusion.
  if (!gridHasPair(next)) {
    const pair = pickCompounds(1, maxTier)[0];
    if (pair) {
      next[0] = { text: pair.a, compound: pair };
      next[1] = { text: pair.b, compound: pair };
    }
  }
  return next;
}
