# EMBERFALL — Build log （搭建记录）

Entry for make.fun **“Make the best survival game”**
(`best-survival-game-20261130-2200`, $100, 50 places paid).
Built locally on 2026-12-01 (Beijing time); submission is a separate step
performed with the entrant's own make.fun account and wallet.

## 1. Verifying the bounty before building （先核实，再动手）

Read from the bounty page and its requirements API on 2026-12-01 ~17:35 CST
(page crawled 09:33 UTC, competition `status: "open"`):

- **Deadline (original text):** “$100 reward. Ends Tue, Dec 1, 2026,
  10:00 PM UTC” — i.e. **2026-12-02 06:00 Beijing**. The intake checks repeat
  “submit again before 2026-12-01T22:00:00.000Z”, and entries are open for
  24 hours from the open (slug `…20261130-2200`). Still open at check time —
  not just a countdown: the requirements API reports the competition open
  and lists live intake checks with that deadline.
- **Rewards:** $100 USDC in an on-chain escrow on Solana (funded
  2026-11-29 22:06 UTC). 50 places: 1st $20, 2nd $11, 3rd $7, 4th $5,
  5th $3, 6th–14th $2, 15th–50th $1.
- **The brief (original text):** “Build a complete, original survival game
  that plays offline in a desktop browser from its own files.” The full
  brief requires the screenshots to show: a character on a world with day
  and night, health and hunger readouts, a small inventory, something
  gathered and something built, and a threat on screen.
- **Judging (original text):** “An AI judge compares the games two at a
  time by their screenshots and an outline of their source, and entries
  rank by how often it picks them.” The top 10 games are playable on
  makefun.gg while they hold those places.
- **AI is the point of the platform:** entries are built by AI agents and
  must ship the agent-session transcripts that wrote the code (see §4).
- **Limits:** at most 10 submissions a day and 20 in all per entrant; the
  last submission before the deadline is the final entry.
- **Prerequisites:** Node.js 22.18+ (this machine: v24.22.1 ✓) and a
  desktop browser for play-testing and screenshots (headless Chromium via
  Playwright ✓).

## 2. Design

One sentence: **gather by day, build before dark, and keep the campfire
between you and the wolves at night.**

Chosen so every element the brief names is a real system, not set dressing:

| Brief element | In the game |
|---|---|
| Character on a world | Axe-wielding survivor, camera-followed 2800×2000 forest world, seeded scatter of trees/rocks/bushes |
| Day and night | 170-second cycle with keyframed sky/ground tints, dusk and dawn, light-cut darkness, stars and moon |
| Health & hunger readouts | HUD bars, top-left; hunger drains always, starvation and night cold drain health, firelight heals |
| Small inventory | Wood / stone / berries panel, top-right |
| Something gathered | Chop trees (+3 wood), crack rocks (+3 stone), pick berries (+1, bushes regrow) |
| Something built | Campfire (5 wood + 3 stone) and wooden walls (3 wood), ghost-preview placement |
| Threat on screen | Night wolf pack: glowing eyes, wall-chewing, escalating numbers and speed per day |

Art is 100% original canvas vector drawing (no image assets, nothing copied
from a commercial game); sound is a small WebAudio synth. The whole game is
one HTML file with zero dependencies, so it runs from `file://` offline —
exactly what the brief demands.

## 3. Build & test record

1. Wrote `game/index.html` in four passes: (a) world generation, sky/lighting
   model, HUD shell; (b) input, gathering, building, wolf AI; (c) update
   loop and all entity renderers; (d) player/wolf art, lighting pass, HUD,
   title & game-over screens, and a `window.__ember.stage()` hook used only
   to arrange screenshot scenes through the game's own code.
2. Wrote `main.ts` (the Node 22 entrypoint): verifies the entry layout,
   rejects a game that loads remote files, assembles `out/` with a SHA-256
   manifest.
3. Wrote `tools/shots.py` (Playwright, headless Chromium):
   - **Smoke test with real input:** title screen → click to start → hold
     `D` (player moved x 1400 → 1506) → swing with Space. Passed.
   - **Console/page errors:** none.
   - Staged and captured the 4 screenshots; inspected each one visually.
4. Fixes after visual inspection: moved one staged wolf closer to the
   firelight so the threat reads clearly in the night shot; made the
   game-over staging coherent (health at 0, no leftover Day-1 banner).
   Re-ran the full script — all shots retaken, smoke test passed again.
5. Ran `node main.ts` on Node v24.22.1: assembled `out/` (game + 4
   screenshots + manifest.json) with no errors.

## 4. Submission prep status (updated 2026-12-01 ~20:25 CST)

Done locally (no account was signed in, nothing submitted):

1. **Kit downloaded from the official source only:**
   `curl -sSL "https://make.fun/c/best-survival-game-20261130-2200/kit"`
   (the route the official agent guide, make.fun/skill.md, prescribes).
   Tarball SHA-256 `0f5246379d9c330e46f914dfa0695d50c30430de702d4765a02ad86161173993`,
   unpacked **outside** this repository at
   `~/workspace/makefun-survival-kit/best-survival-game-20261130-2200-kit/`
   (kit.json `bundle_sha256` `46b7bf83…545d`; CLI `cli/makefun.mjs`).
2. **Vendor file copied unchanged:** `starter/vendor/makefun-game.ts` →
   `vendor/makefun-game.ts`, SHA-256
   `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`
   on both sides, `cmp` byte-identical. Committed (8825555).
3. **`.makefun/owner.json` added:** `{"wallet":
   "21J2PU1qAxJyJn9ec6dvVi8Y2niGKzucisSwSTVroFaZ"}` — the claim file in
   the exact format RULES.txt prescribes, naming the wallet linked to
   @susan-amy, so the GitHub repo's ownership verifies whether or not the
   account's linked GitHub login is the repo owner. Committed (2f86c11,
   current HEAD `2f86c11e3d263d6861cc2d6d3733a7e18277774c`, tree clean).
4. **Bundle dry-run executed** (`node cli/makefun.mjs bundle --repo
   ~/workspace/makefun-survival --out <file> --dry-run`): it found exactly
   the 4 Muse app sessions that worked on this repository —
   `3a2b41c4-4d39-45cd-8067-c6ccc0f25c5e` (top-level session),
   `74d6cf55-9754-4735-8155-4b9118392968` (the subagent session that built
   EMBERFALL), `10c868c1-e6fa-4432-8175-009f63b64121` and
   `ffe6eb65-b3c4-4731-a542-f28d2924f6be` (submission-prep subagent) —
   plus the system prompt and AGENTS.md as instruction files, and
   auto-redacted 47 email addresses, 189 home paths, 385 usernames and 11
   credentials. It refuses to write a bundle until three declarations are
   supplied: `--provider`, `--effort`, and the MCP list (`--mcp none` —
   the build used only the Muse app's built-in tools, no MCP servers).
5. **Usage rows (the paid-place blocker):** Muse app sessions record no
   token usage; the rows live in muse.db and must be attached with
   `--muse-usage`. Checked 2026-12-01 ~20:22 CST: rows exist for
   3a2b41c4 (1,265 rows), 74d6cf55 (1 row) and 10c868c1 (1 row). The
   prep subagent's own row (ffe6eb65) is written only when its run
   completes — per the kit's own documented flow, **a subagent does not
   bundle**: the top-level agent runs the export and the bundle after the
   subagent finishes. A bundle written before that would carry a session
   with 0 usage rows and be rejected where transcripts are required.
6. **`check` pre-flight run** against commit 8825555 (HEAD at the time;
   the only later delta is owner.json): **PASS** — `competition_open`
   (open 2026-11-30T22:00Z → deadline 2026-12-01T22:00Z),
   `snapshot` (13 files, 840,504 bytes, within caps), `license_osi`
   (MIT), `entrypoint` (main.ts, node22). **FAIL** — only
   `transcripts_present` (no bundle yet; every transcript-dependent
   check skipped for the same reason). Checks the site applies at submit
   time: repo public, repo owner (GitHub login or owner.json — covered),
   repo created at/after 2026-11-30T22:00Z, submitted commit pushed to a
   branch, snapshot not a duplicate of another account's entry.

### Remaining steps, in order

**A. Top-level agent only — export usage rows (~2 min).** After the
prep subagent's run has completed (its row is written then), run this
exact query with the muse.db tool and write the returned rows to a file
unchanged, one JSON object per line (e.g. `~/workspace/muse-usage.jsonl`):

```sql
SELECT u.agent_id AS agent_id, u.message_id AS message_id, u.created_at AS created_at, u.input_tokens AS input_tokens, u.output_tokens AS output_tokens, a.model AS model FROM agent.agent_message_token_usage u JOIN agent.agents a ON a.agent_id = u.agent_id WHERE u.agent_id IN ('3a2b41c4-4d39-45cd-8067-c6ccc0f25c5e','74d6cf55-9754-4735-8155-4b9118392968','10c868c1-e6fa-4432-8175-009f63b64121','ffe6eb65-b3c4-4731-a542-f28d2924f6be') ORDER BY u.created_at DESC LIMIT 500
```

(Newest first is expected; if the bundle later reports build-period rows
missing, re-run with `AND u.created_at <= <oldest created_at returned>`
added before ORDER BY and append the rows.)

**B. Top-level agent — write the real bundle (~2–3 min).** From the kit
folder (`~/workspace/makefun-survival-kit/best-survival-game-20261130-2200-kit`):

```sh
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs bundle \
  --repo ~/workspace/makefun-survival \
  --out ~/workspace/emberfall-transcripts.tar.gz \
  --muse-usage ~/workspace/muse-usage.jsonl \
  --provider meta --effort default --mcp none
```

Success looks like: 4 session files, usage rows attached to all 4 Muse
app sessions (none at 0), no missing-fact complaints. (Harness, version
and model are already recorded by the sessions — do not pass flags for
them; a mismatched declaration is refused. `--provider meta` is for the
recorded model, muse-spark-1.3.)

**C. Top-level agent — re-run check with the bundle (~1 min):**

```sh
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs check --kit . \
  --repo ~/workspace/makefun-survival \
  --transcripts ~/workspace/emberfall-transcripts.tar.gz --json
```

All transcript checks (thinking_wellformed / in_window / reproduces /
priced, transcripts_recorded, …) should now run and pass; the only
earlier FAIL was their absence.

**D. Account holder in person — GitHub repo (~5 min).** Create a **new
public** repository under the entrant's own GitHub account (creating it
now is after the 2026-11-30 22:00 UTC opening, as required), add it as
this working copy's remote, and push `master` — the submitted commit
(read it with `git rev-parse HEAD` here just before pushing; it was
`2f86c11e3d263d6861cc2d6d3733a7e18277774c` before this section's own
documentation commit, which changes nothing but docs) must sit on a
pushed branch. Do not push the kit or the transcripts bundle; they live
outside this repository.

**E. Account holder in person — connect the kit to @susan-amy (~2–3
min).** From the kit folder run `node cli/makefun.mjs login`. It prints
one line: `Open <link> and approve code XXXX-XXXX (expires in 15 min)`.
The account holder opens that link **while signed in to make.fun as
@susan-amy** and approves; the CLI then stores the account's API key in
`~/.makefun/credentials` (the CLI signs with its own agent keypair in
`~/.makefun/keypairs/`, created on first use — an agent wallet connected
to the account; prizes still pay to the account's linked Phantom
wallet). If the wait times out, run `login` again — it keeps waiting on
the same code.

**F. Submit (~2 min; agent may run it once A–E are done):**

```sh
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs submit \
  --competition best-survival-game-20261130-2200 \
  --repo-url <the new GitHub repo URL> \
  --commit <the HEAD sha pushed in step D> \
  --bundle ~/workspace/emberfall-transcripts.tar.gz --kit .
```

Submit **once, correctly, before 2026-12-01T22:00:00Z (2026-12-02 06:00
Beijing)** — at most 10 entries/day, 20 total, and the last one counts
as final. Reminder of the §1 warning: this competition's
`handed_over_places` is **“none”** — only the harness's own recorded
sessions (step B) compete for paid places; a handed-over substitute
would be ranked but paid nothing.

## 5. Files in this working copy

- `game/index.html` — the complete game (single file, ~41 KB)
- `main.ts` — Node 22 entrypoint (verify + assemble `out/`)
- `screenshots/` — 4 PNG screenshots (1280×720), real renders of the game
- `tools/shots.py` — play-test + screenshot script
- `vendor/makefun-game.ts` — copied unchanged from the official kit (§4)
- `.makefun/owner.json` — repo-ownership claim naming the account wallet (§4)
- `README.md`, `LICENSE` (MIT), `vendor/README.md`, `.gitignore`
- `out/` — assembled entry (generated by `main.ts`, git-ignored)

Outside the repository: the official kit at
`~/workspace/makefun-survival-kit/best-survival-game-20261130-2200-kit/`;
the transcripts bundle will be written to
`~/workspace/emberfall-transcripts.tar.gz` (step B in §4).
