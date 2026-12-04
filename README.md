# Word Reactor

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) [![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Elluddd/word-reactor/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) [![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Elluddd/word-reactor/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Fuse two fragments into one real compound word — before the reactor destabilizes. Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC.

## The game

**Word Reactor** is a word game about fusion. A grid of word fragments sits in a reactor. Pick two fragments: when they form a real compound word — *sun + flower = sunflower* — they fuse, score points, add time, and fresh fragments drop in. When they do not form a word — *sun + fish* is no word at all — the fusion fails and the reactor shakes.

- **Goal:** fuse 12 words to fully charge the reactor before the 90 seconds run out.
- **Pressure:** 5 wrong fusions melt the reactor down. Every right fusion adds +2 seconds.
- **The twist:** decoy fragments look like a pair but are not. The grid always holds at least one real pair, and harder, rarer compounds appear as your streak grows.
- **Controls:** mouse to click fragments, or keys 1–0 to pick them.

## Play it

No install, no network. Serve the `game/` folder with any static server and open `game/index.html` in desktop Chrome:

```sh
npx serve game
# or: python3 -m http.server --directory game
```

## Files

| File | Job |
| --- | --- |
| `game/index.html` | The page: title, play and game-over screens. |
| `game/styles.css` | The reactor-room look. |
| `game/src/words.js` | The compound-word dictionary and the fragment pool. |
| `game/src/game.js` | The state and rules of one round. |
| `game/src/ui.js` | Everything the player sees. |
| `game/src/main.js` | The entry point: input, clock and screenshot hook. |
| `main.ts` | The hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`. |
| `screenshots/` | Three real renders of the game: how to play, a round in progress, the end of a round. |

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
