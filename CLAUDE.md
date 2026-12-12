# CLAUDE.md - Group B Rally

A mobile-first, top-down 80s Group B rally game. One file, `index.html`: plain JavaScript, everything drawn
on a 2D canvas. No build step, no dependencies, no server. (`README.md` mentions Touge, a spin-off that
shares this game's road generator and physics; it is not in this repo.)

## Hard constraints

- **Single self-contained `index.html`.** Do not split it into modules or add a bundler or npm dependencies.
  The only external request is the Google Font "Press Start 2P"; the game must work if it fails.
- **Mobile first.** Tap the left or right half of the screen to steer (keys: arrows / A / D on desktop).
  Throttle and braking are automatic. Do not add controls that need more than two touch zones.
- **Fictional names, no real branding.** Cars are inspired by real Group B cars but use invented names
  (Audace Quattro S1 E2, Delta Corsa S4, Pelias 205 T16, Ferro RS200, Lauro Rally 037, Marlow Metro 6R4,
  Orion Manta 400). Liveries copy colours and stripe layout only: no sponsor logos, lettering, numbers or
  brand marks. Keep it that way, especially for any store listing.
- Keep it 8-bit in feel: flat shapes, no gradients on game art, retro font for UI. Keep UI text at 8 px or more (7 px was
  too small on phones).
- Held keys and touches are released on `blur` and `visibilitychange` (`relAll`), so steering can't stick.

## Running and testing

- Play: open `index.html` in a browser (or `python3 -m http.server`). There are no query options.
- There is no test framework, but `tools/` has Node scripts (see `tools/README.md`); no browser needed except for screenshots. Run after every change:
  1. **Syntax and smoke:** `node tools/smoke.js` (exit code 1 on failure). It loads `index.html` through `tools/harness.js`
     (stubbed DOM and canvas), draws every car and plays four stage types per car. It has caught ReferenceErrors
     when helper functions were accidentally deleted.
  2. **Logic checks:** `node tools/achievements.js`; `node tools/flow.js` (menus, quitting, championship saves); `node tools/rivals.js` for AI win shares per rally and difficulty.
  3. **Visual check:** `node tools/shot.js out.png "<js snippet>" [w h]` injects a snippet after the game script and
     screenshots it in headless Chrome. This is how cars, patches and scenery were tuned. For a car close-up call
     `drawCar(ctx,0,0,-Math.PI/2,CARS[i],0,1,0,1)` on a scaled canvas (example in the script header).
  4. Headless Chrome with `--virtual-time-budget` freezes `performance.now()`; do profiling without it.
- `tools/bot.js`, `tools/balance.js` and `tools/sensitivity.js` use a bang-bang steering bot (aims at a lookahead
  point on the track). It is useful for regressions and sensitivity, but it handles slides badly, so it under-rates
  low-grip cars. Human test runs are the truth for balance.
- Never test by editing the user's saved data; use a fresh headless profile (localStorage is empty there).

## Code map (game: `index.html`, find by function name; tooling: `tools/`)

| Area | Where |
|---|---|
| Canvas setup, `fit()` | top of script. Logical size `W=200,H=356`, scale `K=4` (backing store 800x1424). `ctx` is a `let` (sprite builder swaps it temporarily) |
| Surfaces | `SURF` (gravel, asphalt, snow, mud): grip, turn, power, top-speed multipliers and palette |
| Cars | `CARS` (index order, stats only), `LOOK` (one look per car), `ORDER` (order shown in the picker), `drawCar` (top-down renderer) |
| Track generation | `gen0` (seeded clothoid-like curvature, hairpin/90-degree events, scenery, patches), `ok` (no self-overlap), `gen` (retries up to 80 seeds) |
| Stages and rallies | `RALLIES` (7 rally definitions; new ones are appended so best-time and ghost keys stay put), `stg(r,i)` builds stage `i` of rally `r`, `BENCH` (benchmark stage) |
| Game flow | `home`, `carSel`, `rallySel`, `stageSel`, `champMenu`, `stageObj` (stage + weather roll), `startStage`, `results`, `champRes`, `benchRes`, `service`/`svc`, `quitTap` (MENU button), `ACT` (button dispatch table, every UI button maps to an `ACT` entry via `data-a`) |
| Physics | `update(dt)` ("Model A", the only handling model) |
| Rendering | `draw`, `drawObj`/`drawX` (scenery), `night`, `duskFx`, `morningFx`, `wxFx`, `fogFx`/`fogGlow`, `frostFx`, `gantry`, `bandAt` |
| Rivals and scoring | `RIV`, `rivT` (AI stage times), `DIFF`, `PTS`, `tbl`, `pos0` |
| Achievements | `ACH`, `AC`, `unlock`, `toast`, `achScreen` |

## Core systems

**Stages.** Each rally has 5 stages with a fixed time-of-day pattern by stage index: 0 morning, 1 day,
2 evening, 3 night, 4 day. `stg` gives every stage its own seed (`R.seed+i*53`) and length (`R.len+i*30`).
One track index is about 10 world units. Start is at index 16, finish at `length-26`. Roads must never come
within 70 units of an earlier part of themselves (`ok`), hairpins and tight bends are what made this fiddly.

**Rally parameters (`RALLIES`).** `s` surface, `seed`, `len`, `pf` pace factor (AI speed), `wx` rain chance
(default .2, snow on snow rallies), `fg` fog chance (default .12; rolled separately from rain, so both can happen), `hp` hairpin chance, `sq` 90-degree chance, `ks` curvature scale, `ww` road
width scale, `pal` palette overrides, `dust` dust amount, `mist` AI mistake multiplier. Environment switches:
`forest`, `dense`, `cabin`, `vill`, `vroof`, `rock`, `rail`, `sh`, `sav`, `acacia`, `huts`, `olive`, `wall`,
`wild`, `euc` (eucalyptus replaces most forest trees, same rng calls), `crowd` (reacting spectator groups, own rng). Road patches: `ice`, `loose`, `flood`
(`frost` is not a patch, only the frosted look of Monte Carlo's verges and scenery).
`bare` removes all scenery (benchmark). `fl` is the flavour text shown in the picker.

**Fog** (ported from Touge's `fogLayer`): `stageObj` rolls `so.fog` against `R.fg` (never in time trial or benchmark) and a
density `so.fd` (.6-1) that also varies along the stage. `fogFx` draws a layer that is clear in a pocket around and ahead
of the car, plus world-fixed banks drifting across the road; it is drawn before the night mask, so at night the headlights
light the fog, and `fogGlow` adds the scatter. Visual only (no grip change); rival par x1.02 as for rain. Chances: Sweden .15,
UK .35, Monte Carlo .3, Greece .05, Finland .2, Kenya .05, Portugal .3. The start hint says FOG (or RAIN + FOG).

**Road patches** (`trk.patches`, kinds `k`): 0 puddle (rain only), 1 black ice (Monte Carlo), 2 loose gravel
(Greece: outside of corners, grip x0.42), 3 flood crossing (Kenya: muddy water in rain, dry wash otherwise,
heavy drag and spray when wet). Colours of kind 3 are derived from the road colour so it blends in. The HUD
shows an ICE / LOOSE / WATER / WASH warning shortly before a patch.

**Scenery** is `trk.sc`, a list of `{x,y,t,s,a,c}`. Types 11-18 were added later: olive tree, stone wall, (13, the sea,
was removed), zebra, giraffe, antelope, 17 eucalyptus (cached in `CR`, collides like a narrow tree), 18 crowd group
(Portugal: `n` people, `c` side of the road, `v` look seed; drawn by `crowd()`, not cached, never collides; people
step back and jump as the car nears, umbrellas in rain, camera flashes at night via `FLS`/`flashes()` after the night
mask). Every rally's roadside spectators are now type 18 groups too (placed where the old static type 4 clusters were, same rng calls so the rest of the scenery is unchanged; Portugal adds its own extra groups at corners). Type 4 drawing code is still there but nothing places it. Types `>=13` other than 17 never collide;
walls and olives collide with a small radius. Dense rallies
(Sweden, Finland) have about 12,000 objects; Greece about 1,500.

**Performance (matters on phones).** Cacheable scenery types (`CR`) are pre-drawn once into small offscreen
sprites (`SPR`, key = type|scale|variant, cleared by `buildGrid` on every `setStage`) and stamped with
`drawImage`. A spatial grid (`buildGrid`/`nearIdx`, 64-unit cells) means the draw loop and the collision check
only visit objects near the screen/car. Order of drawing is preserved by sorting indices
(`nearIdx` fills a reused `Int32Array`, `trk.nb`, and sorts it natively; its result is only valid until the next call).
Monte Carlo's frost (`frostFx`) is drawn once into 72-unit tiles (`FROST`, LRU of 48, cleared by `buildGrid`) and
stamped; it used to cost about 5 ms a frame. Anything that draws
differently per frame (animals, rotating buildings, walls) is not cached. If you add scenery that is
drawn in `drawObj`, decide deliberately whether it joins `CR`.

**Physics (Model A).** Forward speed `va` plus lateral velocity `lx,ly` with grip decay, slip-based rotation,
auto-brake from a target speed that drops with steering angle, off-road penalties, rail/scenery hits, damage
(engine/suspension/chassis) that reduces performance. Car stats `top, acc, grip, turn` feed in multiplied by
the surface table. A second handling model ("B", wheels turning instead of the body rotating) was built and
removed because it felt wrong; do not reintroduce it. Jumps were removed on request (their airborne code too).

**Damage and service.** Three bars (`dmg.e/s/c`). In rally and championship modes there is a service park
between stages with 30 repair points (`DC` costs per point); full repair between championship events.

**Modes.** `rally` (pick a rally, 5 stages, standings after each; deliberately never saved, quitting loses it),
`tt` (time trial with one ghost replay per stage, from the best run in any car), `champ` (every rally in `RALLIES` in sequence, 7 now; end-of-season checks use `RALLIES.length`,
F1-style points `PTS`, saved at every stage start and after every stage), `bench` (see below).

**Championship flow and quitting.** CHAMPIONSHIP opens the season menu first: CONTINUE shows the rally, stage and
the season's car and resumes with that car; NEW SEASON opens the car picker and erases the old season on NEXT.
The MENU button sits top centre (out of the steering zones) and needs a second tap within 2.5 s (QUIT? /
RETIRE?); during the FINISH pause it shows the result at once. Leaving a championship stage (two taps, or closing
the app: the save is then in phase `run`) counts as a retirement: the slowest rival time +10%, damage kept. This
closes the old "quit and replay a bad stage" loophole. `tools/flow.js` checks all of this.

**Rivals (`rivT`).** Five named AI drivers (`RIV`: pace `s`, mistake chance `mp`). Stage time =
`par * (s*difficulty + rallyForm + noise [+ mistake])`, where
`par = len*10/150 * pf * surfaceFactor(asphalt 1.03, gravel 1.14, snow 1.21, mud 1.13) * night 1.06 * rain 1.02`.
Rally form is a deterministic per-rally offset (from `G.fs` / `ch.fs`) so different rivals peak in different
rallies. `hf` (Karlsson .06, Dupont .09) is the chance of a standout stage, 5-10% quicker, so the underdogs
can win single stages. Mistakes cost 1.5-6.5%, with a rare 12% crash; `R.mist` scales the chance (Finland is 2x because
the trees are unforgiving). Hard difficulty: rivals 3% faster, 40% fewer mistakes. Target spread (simulated, last line of
`tools/rivals.js`): Laurent about 49% of stage wins, Virta 30%, Rossi 14%, Karlsson 5%, Dupont 2%; rally wins
about 57/31/10/1.5/0.2; champion about 80/19.
Change pecking order or randomness with `RIV` and the constants in `rivT`, and re-run a simulation.

**Benchmark.** A short grass-only gravel course (`BENCH`, fixed seed 4242, about 25 s). Result screen shows
the AI times computed deterministically (adjusted by `(len-42)*1.055` so it matches full-length stages) and
your position. Use it to calibrate: a perfect run should land roughly between 1st and 2nd.

**Achievements.** Six so far: win a rally, win the championship, win every rally in a championship (`ch.rw`),
win every stage of every rally in a championship (`ch.sw`), win a championship with every car (`AC.cc`), finish
a stage without damage (`dm0` is damage at stage start; not on the benchmark). Hooks are in `results`, `champRes`.

**Persistence (`localStorage`).** `gbr5` best times (`rally*5+stage`), `gbrg5<k>` ghosts, `gbrch` saved season (phase `start`, `run` or `svc`),
`gbrbench` best benchmark time, `gbrd` difficulty, `gbra` achievements. `gbr2`/`gbrg2` are legacy (no longer read or written). Always wrap
storage in try/catch; it can be unavailable. Old saved seasons may lack newer fields (`fs`, `rw`, `sw`): code
must default them.

## Cars

Each entry in `CARS` holds gameplay stats only (`top, acc, grip, turn`, `note`); there are no sprites. The look of car
`i` is `LOOK.D[i]`, attached as `m.lk` (and `bw`/`bl` are computed from it for the picker zoom and the night
headlights). A look is flat vector data in game units, nose towards -y: `pr` body profile as `[y, half width]` pairs
(flares, wedges and ducktails come from here), `L` half length, `yf`/`yr` axles (tyres sit just outside the
profile; front ones turn with steering, drawing only), `c` body colour, `liv(c,p)` livery drawn clipped to the body,
`top(c,p)` glass, vents, scoops, lamps, wings and tail lights (`tl()`, which lights up when braking), `hx` headlamp x.
Helpers inside `LOOK`: `side` (a band following the body side), `glass`, `slats`, `wing`, `mir` (mirrored box).
The set was redesigned from scratch after the real cars (not from the user's old reference drawings);
`tools/mockup/cars2.js` renders the same looks side by side for tuning (keep the two in step if you change one).
A see-through car (the time-trial ghost) is drawn whole into an offscreen canvas (`GC`) and then faded, so its
layers don't show through each other.

**Balance.** Cars are meant to be equally quick but different in feel. Rule of thumb used: rating =
0.45*acc/130 + 0.30*turn/1.07 + 0.15*grip/0.95 + 0.10*top/270, aiming for about 0.985 each. This matched
human lap times (the Pelias used to be about 10% quicker than the rest). Re-check by having a person run the
benchmark with several cars; do not trust the bot for this.

The old cars (before the redesign) followed reference drawings supplied by the user; they are in git history before
the `LOOK` commit if ever wanted.

## Gotchas learned the hard way

- Replacing a line in a long one-line-per-statement file can drop its closing `];` or `}`: re-run `node --check`.
- Night darkness is a separate 2x offscreen canvas; it must be cleared every frame or it ghosts after night stages.
- First stage of a new championship rally once started "as night": time-of-day flags must come from `stg`, not
  leftover state.
- Track draw/undraw range must be long enough that the road tail never pops in view; hairpin overlaps cause
  collisions with the road itself.
- Dashed centre lines flickered on Monte Carlo until they were drawn from fixed positions.
- AI strength was tuned in several rounds because it was far too fast on gravel and snow; touch `pf`,
  surface factors or `RIV` only with a benchmark run in hand.
- Intro scenes for each rally were tried and reverted at the user's request. Do not add them back unasked.

## Release notes

- The game was published as a private artifact during development; the same file is the product. For an
  Android install it works as a PWA: add `manifest.webmanifest`, `sw.js` (cache the file; runtime-cache the
  font) and icons, plus `<link rel="manifest">`/theme-color tags and a guarded service-worker registration.
  These PWA files are not in the repo yet (a zip was handed over separately). Store builds would wrap the hosted
  PWA (Capacitor or PWABuilder).

## Ideas on the table

- More achievements (rain/night/snow stage wins, win by under 0.5 s, win a rally in every car, finish Finland
  with no damage, a championship without using service, play every mode).
- User-drawn car art: preferred format is a transparent top-down PNG, nose up, no shadow, about 240x520 px
  for the longest car at a common pixels-per-metre scale (SVG as plain shapes is also fine), embedded as base64
  so the game stays one file, with the procedural cars as fallback.
- Next performance steps if Finland/Sweden still stutter: thin hidden forest objects, pool dust particles.
- Possible loose ends: tune Kenya rain chance or add a guaranteed flash-flood stage; maybe re-add the Greek
  coast in a different style (the old sea code is in git history before commit b4ff2e4); Pelias colours vs the Audace were once too similar (now resolved).
