/**
 * EMBERFALL — entrypoint for the make.fun "Make the best survival game" bounty.
 *
 * Run with Node.js 22.18 or later:   node main.ts
 *
 * The game itself is a dependency-free static site under game/ (open
 * game/index.html in a desktop browser and play — no server, no network).
 * This entrypoint verifies the entry's structure and assembles the
 * deliverable into out/:
 *   out/game/         the playable game, copied verbatim
 *   out/screenshots/  the 3–4 screenshots of the game running
 *   out/manifest.json file list with sizes and SHA-256 hashes
 * It exits non-zero and says what is wrong if a required piece is missing.
 */
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, "out");

function fail(msg: string): never {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

function sha256(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

function listFiles(dir: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) found.push(...listFiles(p));
    else found.push(p);
  }
  return found.sort();
}

// ---- verify the entry's required pieces -------------------------------
const gameDir = join(root, "game");
const shotsDir = join(root, "screenshots");
if (!existsSync(join(gameDir, "index.html"))) fail("game/index.html is missing");
if (!existsSync(join(root, "LICENSE"))) fail("LICENSE is missing");
if (!existsSync(shotsDir)) fail("screenshots/ is missing");
const shots = readdirSync(shotsDir).filter((n) => n.toLowerCase().endsWith(".png"));
if (shots.length < 3 || shots.length > 4)
  fail(`screenshots/ must hold 3 or 4 PNG screenshots, found ${shots.length}`);

// the game must be self-contained: its index.html may not load remote files
const html = readFileSync(join(gameDir, "index.html"), "utf8");
if (/<(script|link|img)[^>]+(src|href)\s*=\s*"https?:\/\//i.test(html))
  fail("game/index.html loads a remote file; the game must play offline from its own files");

// ---- assemble out/ ------------------------------------------------------
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, "game"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const files = listFiles(outDir).map((p) => ({
  path: relative(outDir, p).split("\\").join("/"),
  bytes: statSync(p).size,
  sha256: sha256(p),
}));
writeFileSync(
  join(outDir, "manifest.json"),
  JSON.stringify({ entry: "EMBERFALL — Keep the Fire Alive", generated_by: "main.ts (Node 22)", files }, null, 2) + "\n",
);

console.log(`EMBERFALL entry assembled in out/ — ${files.length} files:`);
for (const f of files) console.log(`  ${f.path}  (${f.bytes} bytes)`);
console.log("Play it: open out/game/index.html (or game/index.html) in a desktop browser.");
