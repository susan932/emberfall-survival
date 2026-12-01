#!/usr/bin/env python3
"""Play-test EMBERFALL in headless Chromium and take the entry's screenshots.

Run:  ~/workspace/.venv-shots/bin/python tools/shots.py
The game is a local file:// page, so no proxy or network is involved.
Scenes are staged through the game's own hooks (window.__ember.stage),
so every screenshot is a real render of the game's own code.
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "game" / "index.html").as_uri()
SHOTS = ROOT / "screenshots"
SHOTS.mkdir(exist_ok=True)

SCENES = [
    ("day",   "01-day-gathering.png"),
    ("dusk",  "02-dusk-campfire.png"),
    ("night", "03-night-wolves.png"),
    ("over",  "04-game-over.png"),
]

def main():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 720})
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
        page.goto(URL)
        page.wait_for_timeout(600)

        # --- smoke test: title -> click to start -> move & swing with real input
        mode = page.evaluate("window.__ember.state.mode")
        assert mode == "title", f"expected title mode, got {mode}"
        page.mouse.click(640, 360)
        page.wait_for_timeout(200)
        x0 = page.evaluate("window.__ember.player.x")
        page.keyboard.down("d")
        page.wait_for_timeout(500)
        page.keyboard.up("d")
        x1 = page.evaluate("window.__ember.player.x")
        assert x1 > x0 + 30, f"player did not move right: {x0} -> {x1}"
        page.keyboard.press(" ")
        page.wait_for_timeout(120)
        print(f"smoke test ok: mode title->play, player moved {x0:.0f} -> {x1:.0f}")

        # --- staged screenshots
        for name, fname in SCENES:
            page.evaluate(f"window.__ember.stage('{name}')")
            page.wait_for_timeout(900)
            out = SHOTS / fname
            page.screenshot(path=str(out))
            print(f"shot {name}: {out} ({out.stat().st_size} bytes)")
        browser.close()
    if errors:
        print("PAGE ERRORS:", *errors, sep="\n  ", file=sys.stderr)
        sys.exit(1)
    print("no page errors")

if __name__ == "__main__":
    main()
