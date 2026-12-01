[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/susan932/emberfall-survival/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/susan932/emberfall-survival/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

# EMBERFALL — Keep the Fire Alive

A top-down survival game that plays **offline in a desktop browser from its
own files**. One self-contained HTML file — no dependencies, no build step,
no network. Double-click `game/index.html` and play.

Built for make.fun's **“Make the best survival game”** bounty
(`best-survival-game-20261130-2200`). MIT licensed — see `LICENSE`.

## The game

You are alone in a forest clearing with an axe and one rule: **the fire is
life**.

- **By day** — chop trees for wood, crack rocks for stone, pick berries from
  bushes. Your hunger drains constantly; berries are food.
- **Before dark** — spend what you gathered: a **campfire** (5 wood + 3
  stone) whose light holds back the freezing dark and heals you, and
  **wooden walls** (3 wood) that wolves must chew through to reach you.
- **By night** — wolves with glowing eyes hunt you through the trees, and
  away from firelight the cold itself drains your health.
- **Survive** as many days as you can. Death shows your tally — days
  survived, resources gathered, structures built, wolves defeated — and
  `R` starts a new run.

Everything the bounty brief asks to see is on screen: a character on a
world with a full **day/night cycle**, **health and hunger readouts**, a
**small inventory** (wood / stone / berries), **gathering** and **building**,
and a visible **threat** — the night wolf pack.

### Controls

| Input | Action |
|---|---|
| WASD / arrow keys | Move |
| Mouse | Aim |
| Click / Space | Swing the axe — chop, mine, fight |
| E (or Q) | Pick berries / eat a berry |
| 1 | Place a campfire (ghost preview, click to build) |
| 2 | Place a wooden wall (ghost preview, click to build) |
| R | Restart after death |

### Features

- Procedurally scattered world (seeded): ~95 trees, ~46 rocks, ~30 berry
  bushes that regrow, 900 grass tufts, camera that follows across a
  2800×2000 world
- Smooth day → dusk → night → dawn lighting: sky and ground tint keyframes,
  dynamic light-cut darkness with campfire glow, stars, a crescent moon,
  fireflies
- Wolf AI: spawns at night, circles at the edge of firelight, chews through
  walls, bites on a cooldown, knockback and death fades
- Survival systems: hunger, starvation, night cold, campfire warmth and
  healing, escalating wolf packs each day
- Canvas-drawn original art (no image assets), particle effects, screen
  shake, and a tiny WebAudio synth for chops, bites, building and dawn —
  sound starts on the first click, as browsers require
- HUD: health & food bars, day/phase clock with a sun–moon dial, inventory
  panel, build menu, score counters, contextual warnings (“❄ FREEZING”)

## Repository layout

```
main.ts            entrypoint the grader runs (Node 22): verifies the entry
                   and assembles out/ with a hashed manifest
game/index.html    the whole game — one file, zero dependencies
screenshots/       4 screenshots of the game running (see BUILD_LOG.md)
tools/shots.py     the Playwright script that play-tested the game and
                   took the screenshots
vendor/            vendor/makefun-game.ts goes here at submission time,
                   copied unchanged from the official kit (see vendor/README.md)
BUILD_LOG.md       how the game was designed, built and tested
LICENSE            MIT
```

## Run / verify

- Play: open `game/index.html` in desktop Chrome (or any current browser).
- Assemble the entry: `node main.ts` (Node.js 22.18+) — writes `out/` with
  the game, the screenshots and `manifest.json`; it refuses and explains if
  a required piece is missing or the game loads anything remote.
- Re-take the screenshots: `python3 tools/shots.py` with Playwright — it
  smoke-tests real keyboard/mouse play, then stages four scenes through the
  game's own hooks (`window.__ember.stage`) and captures them.

## Screenshots

1. `screenshots/01-day-gathering.png` — Day 1: gathering by a tree, full
   inventory, health & food readouts
2. `screenshots/02-dusk-campfire.png` — Dusk: a campfire and two walls
   built, firelight against the dark
3. `screenshots/03-night-wolves.png` — Night 2: the wolf pack at the edge
   of the firelight, damaged wall, low food
4. `screenshots/04-game-over.png` — The fire went out: run tally and
   restart prompt
