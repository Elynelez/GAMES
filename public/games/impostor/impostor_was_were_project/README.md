# The Impostor — Was & Were Edition

A classroom party game for practicing **was** and **were**. Players privately check their roles, give sentence clues without saying the secret word, and vote for the impostor.

## Files

- `index.html` — game interface and logic.
- `prompts.json` — secret words organized by category. Add or edit prompts here without changing the HTML.

## Run locally

Because the game loads `prompts.json` with `fetch()`, do not open `index.html` directly with `file://`.

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python
Run this command from this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Gameplay

1. Set 3–12 players and enter their names.
2. Pass the device around so each player can privately reveal their role.
3. Non-impostors see the secret word; the impostor sees only its category.
4. Each player gives one English sentence clue using `was` or `were`, without saying the secret word.
5. Players vote privately.
6. If the impostor is the unique player with the most votes, the group catches them. A tie means the impostor escapes.

## Scoring

- +1 point for each non-impostor who votes for the impostor.
- +1 point for every non-impostor if the impostor is caught.
- +2 points for the impostor if they escape.

This project uses plain HTML, CSS, and JavaScript; no external libraries are required.
