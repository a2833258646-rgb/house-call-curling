// House Call — entry point: deliverable validator + make.fun handoff.
// Node 22 runs TypeScript directly:  node main.ts
// The game itself is static files under game/ (open game/index.html offline).
// This script verifies the deliverable structure and that the game makes
// no external network requests, then hands the entry in the way the kit's
// starter main.ts does: it copies game/ and screenshots/ to /output
// (MAKEFUN_OUTPUT_DIR stands in outside the grader) and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// It never touches the network itself.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));

interface Check { name: string; ok: boolean; detail: string }
const checks: Check[] = [];
const check = (name: string, ok: boolean, detail: string): void => {
  checks.push({ name, ok, detail });
};

const gameIndex = join(root, "game", "index.html");
check("game/index.html exists", existsSync(gameIndex), gameIndex);

if (existsSync(gameIndex)) {
  const html = readFileSync(gameIndex, "utf8");
  const external = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
  check("no external URLs in game", external.length === 0,
    external.length ? external.join(", ") : "fully offline");
  for (const marker of ["House Call", "HAMMER", "sweep", "currentCount", "aiChooseShot"]) {
    check(`game contains ${marker}`, html.includes(marker), marker);
  }
  check("game size sane", html.length > 20000 && html.length < 400000,
    `${html.length} bytes`);
}

for (const f of ["README.md", "LICENSE"]) {
  check(`${f} exists`, existsSync(join(root, f)), f);
}

const shotsDir = join(root, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f))
  : [];
check("3-4 screenshots", shots.length >= 3 && shots.length <= 4, shots.join(", ") || "none");
for (const s of shots) {
  const size = statSync(join(shotsDir, s)).size;
  check(`screenshot ${s} within dossier cap`, size > 20000 && size <= 262144, `${size} bytes`);
}

const vendor = join(root, "vendor", "makefun-game.ts");
check("vendor/makefun-game.ts present", existsSync(vendor),
  existsSync(vendor) ? "kit file in place" : "MISSING — see vendor/NOTICE.md");

let failed = 0;
for (const c of checks) {
  console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name} — ${c.detail}`);
  if (!c.ok) failed++;
}
console.log(failed === 0
  ? "\nAll checks passed. Open game/index.html in a desktop browser to play."
  : `\n${failed} check(s) failed.`);
if (failed > 0) process.exit(1);

// ---- make.fun handoff (kit starter convention) ----
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(shotsDir, join(out, "screenshots"), { recursive: true });

// The scorer's caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`Handed in: game/, screenshots/ and dossier.json written to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exit(1);
}
