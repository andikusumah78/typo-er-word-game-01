[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/andikusumah78/typo-er-word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/andikusumah78/typo-er-word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Typo ER — fix the word before time runs out

A small, complete, original browser word game for make.fun's
["Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
bounty ($100 pot, 1st place $30).

**The twist:** every patient is a common English word that arrived with
exactly one letter wrong — BRIDFE instead of BRIDGE. You never type the
whole word; you diagnose it. The clue tells you what the word *means*, the
misspelling tells you where it *hurts*, and the cure is a single letter.

## How to play

- Each round shows a misspelled word and a short definition clue for the real word.
- **Click a letter** to select it, or move with the **← → arrow keys**.
- **Type a letter** (or tap the on-screen letter pad) to try it as the cure.
- A right fix scores **100 points + a time bonus**, stretched by your streak.
- A wrong pick costs **3 seconds**. Each round gives you **20 seconds**.
- **10 rounds** per game, then a final score, best streak, words fixed and accuracy.

## Play it

Serve `game/` with any static server and open `index.html` — no install, no
network, no libraries. For example, from this repo:

```sh
node serve.ts
# open http://localhost:8080
```

## Files

- `game/index.html` — the page: start screen, play screen, end screen.
- `game/src/style.css` — all the look: flat colours, big letter tiles.
- `game/src/words.js` — 120 original words with clues, plus the typo maker.
- `game/src/game.js` — rounds, timer, scoring, keyboard/mouse input, demo shots.
- `main.ts` — hands `game/` and `screenshots/` in and writes `dossier.json`.
- `screenshots/` — three real renders of the game in desktop Chrome.

<sub>Entered on [make.fun](https://make.fun/?ref=69w7r9cr&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
