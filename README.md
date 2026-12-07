[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nuecoco/point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nuecoco/point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# The Last Teahouse

A point-and-click game for the [make.fun](https://make.fun) bounty `best-point-and-click-game-20261206-2000`. A small teahouse on Willow Lane at dusk: Keeper Mira serves a fox-spirit guest who remembers what you did. Find the brass key, unlock the tea cabinet, take the moonpetal tea, brew it at the kettle, and serve the guest — serve the wrong tea first and the guest refuses a second cup until you apologize. All art is drawn with the canvas 2D API; no external images, no network.

## Play it

Serve `game/` with any static HTTP server and open `game/index.html` in desktop Chrome. Click the hotspots (shelf, kettle, guest table), collect the brass key and the moonpetal tea into the inventory strip, and use them on the right hotspots to reach the lantern-lit closing-time ending. Keyboard: 1/2/3 select inventory items, Escape deselects.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`. Run it locally with:

    MAKEFUN_OUTPUT_DIR=out node main.ts

The program runs twice and writes the same bytes both times.
