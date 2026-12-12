#!/bin/sh
# Gate test for the 3 a.m. commit message: run the program, then verify
# the file holds one non-blank line of at most 160 characters.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

text = Path("/output/entry.txt").read_text(encoding="utf-8")
print("characters:", len(text))
print("entry:", text)
assert text.strip(), "entry is blank"
assert "\n" not in text and "\r" not in text, "entry must be one line"
assert 1 <= len(text) <= 160, "entry length is outside the gate"
print("GATE PASS")
PY
