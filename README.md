# House Call — Curling

An original top-down curling game in a single static page. No build step,
no assets, no network requests: open `game/index.html` in a desktop browser
(or serve the folder) and play offline.

![Aiming a draw](screenshots/01-aim.jpg)
![Sweeping a stone home](screenshots/02-sweep.jpg)
![Counting the house](screenshots/03-house.jpg)
![Final scoreboard](screenshots/04-scoreboard.jpg)

## How to play

- **Mouse** aims the delivery line. The dotted path previews the curl and
  where the stone would come to rest at draw weight.
- **Hold and release** (mouse, touch, or Space) charges power and throws.
  Guide ticks on the power meter mark guard, draw, and takeout weight.
- **A / D** picks the turn: in-turn or out-turn. The stone bends toward the
  turn as it slows.
- **Hold mouse / Space while sliding** to sweep: the stone carries farther
  and holds a straighter line, leaving a frost trail on the ice.
- **Arrow keys** fine-tune aim and power; **Enter** throws. Fully playable
  keyboard-only.

Modes: You (Red) vs a CPU skip that calls draws, guards, and takeouts, or
two players on one keyboard. Match length is configurable (2/4/6 ends,
4 or 8 stones each per end).

## Rules implemented

- Teams alternate deliveries; the team with the **hammer** throws last.
- Only the team with the stone closest to the button scores, one point per
  stone nearer than the opponent's best. Stones touching the house count.
- Scoring passes the hammer to the other team; a **blank end** keeps it.
  Scoring without the hammer is announced as a **steal**.
- A delivered stone that stops short of the far hog line without touching
  anything is removed. Stones out the back or sides leave play.
- Physics: ice friction, speed-dependent curl, sweeping that reduces both,
  near-elastic stone collisions with knock-on chains, synthesized sound
  (slide, sweep, granite clack) via WebAudio — no audio files.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, canvas rendering).
- `main.ts` — Node 22 entry point; `node main.ts` validates the deliverable
  structure and confirms the game references no external URLs.
- `screenshots/` — real renders of the game (aim, sweep, house, scoreboard),
  reproducible via `game/index.html?demo=aim|slide|house|scoreboard`.
- `vendor/` — see `vendor/NOTICE.md`; unmodified official kit file
  (`makefun-game.ts`, source and hash in `vendor/NOTICE.md`) used by
  `main.ts` to write the entry dossier. The game does not depend on it.

## License

MIT — see `LICENSE`.
