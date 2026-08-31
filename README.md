# Order of Operations Review Games

Two review games for the 7th grade Order of Operations vocabulary unit, sharing one scoreboard.

- **index.html** — hub page: set up team names, see live scores, launch either game
- **jeopardy.html** — 5×5 Jeopardy board (Operations Basics, Expressions & Order, Exponents & Grouping, Properties, Number Types)
- **speed-round.html** — 15-question timed multiple-choice quiz
- **shared.css / shared.js** — shared styling and the scoreboard logic used by all three pages

## How scoring works

Team names and scores are saved in the browser's local storage, so they persist as you move between the hub, Jeopardy, and the Speed Round, and even if the page is reloaded. Every page has a **Reset Scores** button in the top bar that zeroes every team's score back to 0 without deleting the team names. The hub page also has a **Clear All Teams** button if you want to start over with fresh team names entirely.

Because scores are stored per-browser, run the games from the same computer/browser you'll be projecting from during class, and reset scores between class periods.

## Deploying to GitHub Pages

1. Go to [github.com/new](https://github.com/new) and create a new repository (e.g. `order-of-operations-review`). Keep it Public.
2. On the new repo's page, click **uploading an existing file** and drag in all five files from this folder (`index.html`, `jeopardy.html`, `speed-round.html`, `shared.css`, `shared.js`, `README.md`). Commit the changes.
3. Go to the repo's **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, choose `main` and folder `/ (root)`, then **Save**.
6. Wait a minute, then refresh the Pages settings page — it will show your live URL, something like:
   `https://<your-username>.github.io/order-of-operations-review/`
7. Bookmark that link — it opens straight to the team-setup hub.

## Playing offline (no GitHub needed)

You can also just open `index.html` directly in a browser (double-click it) without deploying anywhere — everything runs locally, including the shared scoreboard.
