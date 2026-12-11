# tools

Node scripts for testing and balancing the game without a browser. They load `../index.html` through
`harness.js`, which evaluates the game's `<script>` with a stubbed DOM and canvas. Node only, no npm packages
(`shot.js` also needs Chrome/Chromium).

| Script | What it does |
|---|---|
| `smoke.js` | Run after every change. Draws all cars, checks the picker, plays 4 stage types per car for 600 frames with `draw()`. Exit code 1 on failure |
| `achievements.js` | Fake championship/rally/stage results and checks which achievements unlock. Exit code 1 on failure |
| `flow.js` | Menu and championship flow: MENU needs two taps, leaving a championship stage is a retirement (also after a reload), CONTINUE keeps the season's car, rally mode saves nothing. Exit code 1 on failure |
| `rivals.js` | Stage/championship win shares of the AI from the real `rivT()`, per rally and difficulty; the last line is every stage over random seasons |
| `bot.js` | A simple steering bot. `node tools/bot.js <car> <mode> <rally> <stage>`; also exports `run` and `best` |
| `balance.js` | Best-of-18 bot times for every car on four stages. Slow (about a minute). The bot under-rates low-grip cars, so use it for regressions, not for final balance |
| `sensitivity.js` | How much each car stat moves the bot's benchmark time |
| `scenery-count.js` | Scenery objects per rally (Sweden and Finland have about 11,000, which drives frame time) |
| `shot.js` | Injects a JS snippet after the game script and screenshots it in headless Chrome, for checking cars, patches and scenery visually |

`harness.js` exports `load()` which returns an object `T` with the game's `G`, `CARS`, `RALLIES`, `RIV`,
`ACT`, `quitTap`, `startStage`, `update`, `draw`, `results`, `rivT`, `dmg`, `keys` and a few getters (`car`, `state`, `t`, `idx`, `trk`,
`ST`, `AC`). If you add game state the tools need, add it to `EXPORTS` in `harness.js`.
