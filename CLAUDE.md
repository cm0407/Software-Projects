# CLAUDE.md

Collins's TCSS 490 (Autumn 2026) portfolio. A static site on GitHub Pages with one card per course artifact (1–5). It's also how every artifact gets submitted: each time one is finished, its card gets filled in and the same site link goes to Canvas.

Live: https://cm0407.github.io/Software-Projects/ · Repo: https://github.com/cm0407/Software-Projects

## Working with Collins

- **Teach, don't just do.** Collins wants to learn the stack. Explain why things work, and give terminal commands (especially `git commit` / `git push`) for Collins to run instead of running them yourself, unless asked.
- **Don't write personal content.** The About text, card reflections, and artifact ideas must be Collins's own words; the course grades placeholder ideas on that. Ask questions or give prompts instead.
- **Windows machine.** Give PowerShell/Windows commands, never macOS ones. Use `python`, not `python3` (on this machine `python3` is a Microsoft Store placeholder).
- **Explain in ASD-STE100, in an interactive HTML page.** Write all explanations in ASD-STE100 Simplified Technical English: active voice, one instruction or topic per sentence, approved words with one meaning each, procedural sentences of 20 words or fewer, descriptive sentences of 25 or fewer, and numbered steps for procedures. Any explanation longer than a few sentences goes in a self-contained HTML file in `explainers/` (one topic per file, such as `explainers/git-push.html`; gitignored, so it does not deploy). The terminal reply gives a one-line STE summary and the command to open it (`start explainers\git-push.html`). Make each page beautiful and interactive, and use a diagram whenever one helps (inline SVG or `<canvas>`: data flow, file structure, git states, call order), with controls such as step-through buttons, hover labels or toggles. Reuse the site's colors and fonts from the `:root` variables in `style.css`; no libraries other than Google Fonts.
- **Keep the log.** After each working session, add an entry to `NOTES.md`: what was asked, what was decided, what was abandoned. The course requires this log in every artifact's repo.

## Structure

- `index.html` — header (`<canvas id="field">` slope field, name, Euler's-method formula, step-size radios, "New starting point" button, error readout), About section, empty `<ol id="card-grid" class="timeline">`; loads IBM Plex Sans and STIX Two Text from Google Fonts
- `cards.js` — the `artifacts` array; **the only file edited when an artifact is finished**
- `script.js` — loops over `artifacts` and builds one timeline step, `<li class="step {status}">`, each, labeled y₁…y₅
- `euler.js` — header plot: slope field for y′ = sin t − y/2, an Euler's-method path (click to restart, radios set h) and the exact solution for comparison; draws paths instantly if the visitor prefers reduced motion. Reads colors from the CSS variables
- `style.css` — slate-ink theme with one amber accent; colors, fonts and type scale as CSS variables in `:root`; timeline dot is filled for `.step.done`, half-filled for `.step.in-progress`, dashed for `.step.idea`
- `NOTES.md` — build log (required by the course)
- `AI_Journal.md` — Collins's weekly AI usage journal for the course, updated every Sunday; Collins's own words, so don't write entries (see "Don't write personal content")

`cards.js` must load before `script.js`, since script.js reads the global `artifacts`.

## Card fields

`number`, `extra` (optional; `true` for an extra artifact beyond the five, worth +0.3 each and submitted to Extra Artifact 1–3 on Canvas; shows "Extra artifact N" and an x label instead of y), `status` (`"done"`, `"in-progress"`, or `"idea"`, which sets the timeline dot: filled, half-filled, or dashed), `week` (only for `"in-progress"`, shown as "week N of 5"; Artifact 5 needs an updated card each week of the five), `title`, `link` (empty string shows "Link coming soon"), `video` (optional; relative path such as `"demo/careforall_class_demo.mp4"`, shown as a "Watch demo video" link), `body` (reflection when done, ideas when not). Strings are double-quoted, so a stray `"` inside `body` breaks the whole page. The card text is inserted with `innerHTML`, which is fine because it's Collins's own data only.

## Run and deploy

- Local: `python -m http.server 8000` from this folder, then open http://localhost:8000 (or just open `index.html`)
- Deploy: push to `main`; GitHub Pages serves the repo root. Check the Actions tab for "pages build and deployment."

## Constraints

- Front end only: no server, no database, no build step (course requirement for Artifact 1).
- Public repo and site: no secrets, and nothing Collins wouldn't want an employer to read.
- GitHub Pages paths are case-sensitive even though Windows isn't, so keep filenames and `href`s matching exactly.
