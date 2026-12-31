# House Call — Entry Dossier (draft, not yet submitted)

Competition: Make the best curling game (make.fun)
Entry title: House Call

## What it is

An original, complete top-down curling game in a single static page
(`game/index.html`). No build step, no assets, no network requests;
it plays offline in a desktop browser with mouse, keyboard, or touch.

## How to play

- Mouse aims the delivery line; the dotted path previews curl and the
  resting spot at draw weight.
- Hold and release (mouse, touch, or Space) to charge power and throw.
  Guide ticks mark guard, draw, and takeout weight.
- A / D selects in-turn or out-turn; the stone bends toward the turn
  as it slows.
- Hold mouse / Space while the stone slides to sweep: it carries
  farther and holds a straighter line, leaving a frost trail.
- Arrow keys fine-tune aim and power; Enter throws. Fully playable
  keyboard-only.

Modes: Red vs a CPU skip that calls draws, guards, and takeouts, or
two players on one keyboard. Match length is configurable
(2/4/6 ends, 4 or 8 stones per team per end).

## Rules implemented

- Teams alternate deliveries; the team with the hammer throws last.
- Only the team with the stone closest to the button scores, one point
  per stone nearer than the opponent's best; stones touching the
  house count.
- Scoring passes the hammer; a blank end keeps it; scoring without
  the hammer is announced as a steal.
- A delivered stone stopping short of the far hog line without
  touching anything is removed; stones out the back or sides leave
  play.
- Physics: ice friction, speed-dependent curl, sweeping that reduces
  both, near-elastic collisions with knock-on chains, and synthesized
  WebAudio sound (slide, sweep, granite clack) — no audio files.

## Screenshots

Real renders of the game's own code, reproducible via
`game/index.html?demo=aim|slide|house|scoreboard`:

- `screenshots/01-aim.jpg` — aiming a draw (sheet, house, both teams'
  stones, end, hammer, score on screen)
- `screenshots/02-sweep.jpg` — sweeping a stone home (brush + frost
  trail)
- `screenshots/03-house.jpg` — counting the house
- `screenshots/04-scoreboard.jpg` — final scoreboard

## AI participation

The game was designed and built with an AI coding agent (Muse)
working for the entrant: design direction, game code, rules/physics,
and screenshot verification in a real Chrome browser were produced in
agent sessions at the entrant's direction. The entrant chose the
competition and approved preparing the entry.

## Still missing before submission

- AI session transcripts / transcript bundle in the form the
  competition requires — to be packaged with the official kit CLI at
  submission time; not fabricated here.
- Public GitHub repository (created after the competition opened)
  or a source bundle, plus the entrant's make.fun account and payout
  wallet, which the entrant sets up personally.

## License

MIT — see `LICENSE`.
