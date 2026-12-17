# Build Log: Portfolio (Artifact 1)

## Goal

A static portfolio site (HTML/CSS/JS, no server or database) deployed on GitHub Pages, with one card for each of the five TCSS 490 artifacts. Card 1 describes this site; cards 2–5 hold my ideas until I build them. The same site gets a card filled in after every artifact this quarter.

Live site: https://cm0407.github.io/Software-Projects/

## AI tools used

- Session 1: Claude web chat (claude.ai)
- Session 2: Claude Code (VS Code extension)
- Session 3: Claude Code
- Session 4: Claude Code
- Session 5: Claude Code
- Session 6: Claude Code
- Session 7: Claude Code
- Session 8: Claude Code
- Session 9: Claude Code
- Session 10: Claude Code

## Session 1: Oct 11

**Asked:** Step-by-step guide to build and deploy a static portfolio per the Artifact 1 spec.
**Got:** File structure (HTML/CSS/JS split), data-driven cards, GitHub Pages deploy steps.
**What I changed / learned:**

- I needed to be more specific on what I wanted on my portfolio, even though I gave claude context of the assignment it did not ask me the 1st thing mentioned about what I would like to be on the webpage about me.

## Session 2: Oct 11–12

- After asking claude webchat how to make a portfolio website after giving it the context of the assignment, I ran into an issue where it gave me commands to run on my terminal as if I was on a mac. It took me a bit to debug but after I switched to Claude code, the Claude CLI recognized the issue well and gave me new instructions and I was able to deploy my portfolio.

**Asked Claude Code for:**

1. A step-by-step walkthrough of the rest of the spec that explains _why_ each step works, not just code to paste.
2. Why `python3 -m http.server 8000` didn't work.
3. How to add a `.gitignore`.
4. Whether the live site updates when I save locally.
5. How to stop the Python server.
6. To write up this log, a `CLAUDE.md`, and a `README.md`.

**Decided:**

- Kept the Session 1 structure: card data lives in `cards.js`, and `script.js` turns it into HTML. Updating a card later means editing one object.
- Wrote the About section and card ideas myself. Claude Code gave brainstorming questions instead of writing them.
- Renamed the branch from `master` to `main` before the first push.
- Named the GitHub repo `Software-Projects`, so the site lives at `cm0407.github.io/Software-Projects/`.
- Pointed the Artifact 1 card's link at the repo instead of the live site, since visitors are already on the site and the repo is where this log lives.
- Added a `.gitignore` (`.env`, `node_modules/`, `dist/`, `*.log`, etc.) now, before any secrets or build tools exist.

**Abandoned:**

- The Claude web chat, for Claude Code, after the web chat kept giving Mac terminal commands.
- `python3 -m http.server`. On Windows, `python3` is a Microsoft Store placeholder; `python -m http.server 8000` runs my real install.
- The Session 1 placeholder titles ("Ideas for Artifact N"), replaced with titles for my actual ideas.

**Takeaways:**

- Saving a file only changes my laptop. The live site updates after `git add` → `git commit` → `git push`, and GitHub Pages redeploys in about a minute. The Actions tab shows when it's done, and Ctrl+F5 skips the browser's cached copy.
- `.gitignore` only works on files Git isn't tracking yet. A secret that was already committed stays in the public history.
- Only one program can use a port at a time. Stop the server with Ctrl+C, or `Stop-Process -Id <id>` if the terminal is gone.
- `script.js` has to load after `cards.js` because it uses the `artifacts` variable that `cards.js` creates.

## Session 3: Oct 15–16

**Asked Claude Code for:**

1. To work on the Portfolio folder. It reviewed the project and listed what was left from the Session 2 next steps.
2. To re-explain that list less technically: "try to be not too technical but rather as if you are teaching me software development throughout this process."
3. To check my fix for the Artifact 4 card. The first time, my edits didn't show up because I hadn't saved the file.
4. A redesign: "lets add some techyness, mathyness to it. I like a green gradient dark mode background, advance the look."
5. Why the redesign looked exactly the same when I ran it locally.
6. To add this session to the log.

**Decided:**

- Fixed the Artifact 4 card myself: set its `status` to `"idea"` so it gets the dashed border, and deleted the out-of-date "fill in after deploying" comment in `cards.js`. Committed and pushed it on my own.
- Redesigned the site:
  - Dark green gradient background with faint graph-paper lines, made from layered CSS gradients instead of an image.
  - All colors and fonts named once as CSS variables at the top of `style.css`.
  - Two fonts: JetBrains Mono (a coding font) for my name, headings, and labels, and Inter for paragraphs.
  - A terminal-style header (`~/portfolio $ whoami`) with a blinking cursor after my name.
  - Animated sine waves behind the header, drawn on a `<canvas>` by a new file, `waves.js`. I kept it separate from `script.js` so each file has one job. The waves stay still for visitors who turn on "reduce motion."
  - An equation box showing Euler's method, a nod to my SLMath research on numerical methods for differential equations.
  - `//` before section headings, cards that lift and glow on hover, a solid green badge on finished cards, and ∎ (end of proof) in the footer.
- Kept my About text and card text word for word. Only the design changed.
- Added `waves.js` to the file lists in `README.md` and `CLAUDE.md`.
- Grew the Group Shuffle idea into a **Facilitator Assistant**, a web app for my facilitator role that shuffles students into groups, takes attendance, and sends emails. It becomes Artifact 2, and the Investment platform moves to Artifact 3.
- Each artifact gets its own folder in `TCSS_490` and its own GitHub repo, instead of a subfolder in `Portfolio`. The portfolio card links to it when it's done.

**Abandoned:**

- The first position of the waves, which ran through the "Mathematics + Computer Science" line and made it harder to read. They now sit lower, behind the equation box.

**Takeaways:**

- Typing in VS Code doesn't change the file until I save it. A white dot on the tab means unsaved changes, and File → Auto Save saves automatically.
- `git diff` shows exactly what changed since my last commit. It's a good check before committing.
- The Artifact 4 bug was easy to miss because the badge still said "Idea" while the border was wrong. When code makes a choice based on a value, think about what happens if that value is blank.
- Browsers cache files, so a page can look unchanged after an edit. Ctrl+F5 forces a fresh download, a private window (Ctrl+Shift+N) starts with no cache, and F12 → Network → "Disable cache" turns caching off while Developer Tools is open.
- A new file is "untracked" until `git add` includes it. `git add .` adds every change in the folder, so run `git status` first to see what that includes.
- Animation on a canvas is a flipbook: about 60 times a second the code erases the canvas and redraws the waves a little further along in time.

## Session 4: Oct 18

**Asked Claude Code for:**

1. To fill in the Artifact 2 card for the final submission of Artifact 2 (Something You Will Use): a link to what I built and a short reflection on how it went and what I learned.

**Decided:**

- Marked the Artifact 2 card `"done"`, so it gets the solid green "Complete" badge instead of the dashed "Idea" border.
- Pointed its link at the live app, https://cm0407.github.io/Facitant/, so visitors can try it. Claude Code checked that the page loads before I linked it. The build log for Facitant lives in its own repo, https://github.com/cm0407/Facitant.
- Kept the title "Facilitator Assistant."
- Replaced the idea text with my reflection, which I wrote myself.

**Abandoned:**

- The idea text for Artifact 2 ("shuffles students into groups, takes attendance, and sends out emails"). Version 1 does the group shuffle and seating chart; attendance and emails are still planned.

**Takeaways:**

- This step was quite straight forward.

## Session 5: Oct 23

**Asked Claude Code for:**

1. Whether my AI Journal was in a GitHub repo anywhere. It wasn't: it only lived in the `TCSS_490` folder on OneDrive.
2. To add it to this repo.

**Decided:**

- Moved `AI_Journal.md` into this folder instead of copying it, so there's only one copy to update each Sunday and the GitHub version never goes out of date.
- Added it to the file lists in `README.md` and `CLAUDE.md`.

## Session 6: Oct 25

**Asked Claude Code for:**

1. To fill in the Artifact 5 idea: a personal tutoring business with web services, customer integration, and appointment setting, covering middle school math through Calculus 4, Linear Algebra, Discrete Math, Real Analysis, Mathematical Proofs, Differential Equations, Abstract Algebra, and Probability and Statistics. The body should describe my passion for helping people with math, especially in my Kenyan community, and the idea of growing it into a larger tutoring franchise.

**Decided:**

- Titled the card "Personal Tutoring Business" and kept its `status` as `"idea"`.
- Built the card text from my own wording in the request, with only light cleanup, since the ideas need to be in my own words.

**Abandoned:**

- The "NO IDEA YET" placeholder for Artifact 5.

## Session 7: Oct 26

**Asked Claude Code for:**

1. To fill in the Artifact 3 card: link it to https://cm0407.github.io/AI-Investment-Project/ and turn my weekly write-up into a 100–200 word reflection on what I learned.
2. To make that reflection shorter, "short and sweet" like Artifacts 1 and 2, and to remove the leftover `[ ]` around the Artifact 2 reflection.

**Decided:**

- Marked the Artifact 3 card `"done"` and pointed its link at the live site. Claude Code checked that the page loads before I linked it.
- Kept the title "Investment platform."
- Cut my write-up down to about 85 words using my own sentences, to match the length of the Artifact 1 and 2 cards: the model as a judge for the half of my rubric that needs judgement, and the catalysts gap the backtest found.
- Removed the `[ ]` left over from the placeholder around the Artifact 2 reflection. They were showing on the live site.

**Abandoned:**

- The Artifact 3 idea text ("I wish investment information was as easily accessible as social media is...").
- A first, 194-word version of the reflection. It was too long next to the other cards.
- Parts of my write-up that didn't make the short version: the 100-point rubric breakdown, the seven checks, the 14 hand-written judgments and 3.4-point gap, planning before building this time, not writing the Next.js/MUI frontend, and Claude catching two bugs I would have missed.

## Session 8: Nov 1

**Asked Claude Code for:**

1. To pull the latest changes from GitHub. The remote had one new commit, "Week 4 AI usage," which only changed `AI_Journal.md`.
2. To add an "AI Journal Proposal" to `AI_Journal.md`: 2–3 paragraphs in my tone on how I'll keep the journal. My plan: at the end of each AI session, write down what I did and how AI helped, then at the end of the week compile those notes into the weekly entry.

**Decided:**

- Ran `git fetch` first to see what was coming, then `git pull --ff-only`, since the incoming commit didn't touch my uncommitted files.
- Restored Sessions 5–7 in this log. They had been deleted from my working copy, most likely by saving an older copy of `NOTES.md` that was still open in my editor. Kept the Session 4 takeaway I wrote in that save.
- Claude Code drafted the proposal from my plan because I asked it to write in my tone, even though journal entries are normally written by me. I'll reread it and change anything that doesn't sound like me.
- Put the proposal at the top of the journal, above Week 1, since it describes how every weekly entry gets written.
- Left my uncommitted Artifact 3 reflection edit in `cards.js` as it was.

**Takeaways:**

- `git fetch` downloads new commits without changing my files, and `git log HEAD..origin/main` lists what a pull would bring in.
- `git pull` only stops for uncommitted changes when an incoming commit edits one of the same files.
- If a file changes on disk while an older copy is open in my editor, saving the editor's copy overwrites the newer version. Running `git diff` before committing catches it.

## Session 9: Nov 8

**Asked Claude Code for:**

1. To replace the Artifact 4 card with SuperDriver, a driver's ed learning app for young people that I'm building with Abdulrahman Elmi, rewritten from our project description into my tone.
2. To commit and push the change without the Claude co-author line on the commit.
3. To link the card to the SuperDriver repo, https://github.com/abdulrahman1121/super-driver.
4. To mark the card `"done"` now that V1 is built.
5. (Nov 9) To point the link at the live app, https://super-driver-seven.vercel.app/, and update the description.

**Decided:**

- Titled the card "SuperDriver" and at first kept its `status` as `"idea"` with no link. Changed it to `"done"` once V1 was built. The body is still the project description for now; I'll replace it with my own reflection.
- Claude Code reworded our project description in my tone because I asked it to. I'll reread it and change anything that doesn't sound like me.
- Kept the parts a visitor cares about: what you learn, the lesson types, the Khan Academy feel, V1 (Washington only, no sign-in, 2 days) and V2 (state picker, Google sign-in, mini driving simulation), and that we're splitting the work feature by feature with AI's help.
- Left out the lines that were instructions for the AI building the app, like "build original visuals only" and "do not copy Khan Academy branding."
- Pointed the card's link at the SuperDriver repo at first. Claude Code found the repo is private, so it showed a 404 to anyone who isn't a collaborator, including visitors to my site. Switched to the live Vercel app instead, which Claude Code checked loads.
- Rewrote the description in my tone from what's actually on the live app: 4 lessons, 17 skill checks, explanations when you miss a question, and progress tracking. Dropped the 2-day target, plus the scenario puzzles and timed practice test, which aren't on the home page. V2 plans stay as "next."

**Abandoned:**

- The Artifact 4 idea for a REU and internship resource site.

## Session 10: Nov 16

**Asked Claude Code for:**

1. To fill in the Artifact 5 card with the live site, https://frontend-pink-eight-29.vercel.app/, and a reflection of 6 sentences or less, summarized in my tone from our brainstorm summary (`artifact #5 progress.txt`). The main thing I learned: how to research software that already exists and see what we can build that doesn't.
2. To commit and push it, with no Claude co-author line on any commit from now on.
3. To replace the Artifact 4 project description with a short reflection, combining two of my weekly AI journal write-ups: planning SuperDriver with Abdulrahman, and the Jest crash while testing my lessons.
4. To mark Artifact 5 as in progress, since it's the Moonshot: a five-week project (due Dec 13, show and tell Dec 7) where the card has to show where I am each week. We're in week 1.

**Decided:**

- Replaced the Personal Tutoring Business idea with CareForAll, the care organization tracking app I'm building with Abdulrahman Elmi. Marked the card `"done"`.
- Claude Code checked that the live site loads. It's a JavaScript app, so the page text only shows up once the browser runs it. Claude Code searched the app's code to confirm the three features the card mentions (offline kiosk check-in, voice logging, routine-change alerts) are on the site before naming them.
- Claude Code wrote the reflection in my tone from the brainstorm summary because I asked it to. I'll reread it and change anything that doesn't sound like me.
- Kept: where the idea came from, researching Procare, Brightwheel, and StoriiCare to find the gap (small programs still on paper), the three features, the voice-vs-offline tradeoff, and the operator interviews as next steps.
- Added a third card status, `"in-progress"`, with a teal border and badge. It sits between the dashed Idea look and the solid green Complete one. A new `week` field puts "In progress · Week 1" on the badge, so each week's update is one number in `cards.js`. Artifact 5 uses it until the final submission, then switches to `"done"`.
- Committed and pushed the Artifact 4 and 5 cards with only my name on the commit. Claude Code saved this as a standing preference.
- Artifact 4's card now has a reflection instead of the project description, as I planned in Session 9. It's 5 sentences in my own wording from the journal: planning with a teammate before coding, my part (9 lessons and 159 questions, one agent writing and one fact-checking), and the crash the AI caused by running a production build over my dev server's `.next` folder.

**Abandoned:**

- The Personal Tutoring Business idea for Artifact 5.
- Parts of the brainstorm that didn't fit in 6 sentences: the Procare stat that 44% of programs without software still use paper, audio privacy, alerts as observations instead of diagnoses, the org-type architecture decision, and the 3-phase roadmap.
- The Artifact 4 project description (4 lessons, 17 skill checks, the Khan Academy feel, V2 plans).
- Parts of the journal that didn't fit: the Supabase guest-progress and Google sign-in plan, Docker, how Claude found the problem (my dev server running since Nov 11, its own test server still running after it said it stopped it), and using AI to study for my math classes.

## Session 11: Nov 22

**Asked Claude Code for:**

- Adding my Week 6 and Week 7 entries to `AI_Journal.md`
- Removing the leftover "YOUR TURN: add any other AI tool…" notes from Weeks 1–4
- Figuring out why the preview didn't show the new weeks
- An outline for the end-of-quarter write-up (Stage 2 of 3)

**Decided:**

- Weeks 6 and 7 went in with my wording unchanged, formatted like Week 5.
- The preview problem came from a second, older `AI_Journal.md` one folder up, outside the repo. It went to the Recycle Bin instead of being permanently deleted, since it still had my original Week 1–2 drafts.
- The write-up outline follows my three parts (Introduction, My AI use progression, Conclusion), with the course's four questions placed inside them and pointers to the weeks that back up each one. The main point and the advice are left as [YOUR TURN] for me to write.

**Abandoned:**

- Permanently deleting the old journal copy.

## Session 12: Nov 22

**Asked Claude Code for:**

- Moving the Artifact 5 (CareForAll) card to Week 2

**Decided:**

- Changed `week` from 1 to 2 in `cards.js`, so the badge reads "In progress · Week 2".
- Left the reflection text as is for now. It's my own words, and I'll decide whether to add this week's progress (TypeScript conversion, the deploy fix that made sub-pages load on refresh).

**Abandoned:**

- Nothing this session.

## Session 13: Nov 23

**Asked Claude Code for:**

- Adding this week's CareForAll progress to the Artifact 5 card, with a little more wording around my notes: we added photos for better visualization, and I haven't reached out to childcare operators yet

**Decided:**

- Added two sentences to the card: the real photos that replaced the gray placeholders on the home and childcare pages (free Unsplash photos, each photographer credited on the page), and that the operator interviews are still our next step.
- Claude Code checked the CareForAll repo before writing, to confirm the photos were merged (PR #4) and which pages they're on.

**Abandoned:**

- The TypeScript and refresh-404 questions for this week's card. I only wrote about the photos and the interviews.

## Session 14: Dec 6

**Asked Claude Code for:**

- Adding a sentence or two to the Artifact 5 (CareForAll) card about last week: meeting with Abdulrahman about working while I travel, photos for each mini app, reset password, child profiles and the early access form

**Decided:**

- Added two sentences to the card and moved it to Week 3, so the badge reads "In progress · Week 3".
- Claude Code checked the CareForAll repo first: the new photos, sign-in, reset password and early access pages were merged into `main`. The child profiles feature wasn't in `main` yet when it pulled, but I'm counting it as built last week.

**Abandoned:**

- Nothing this session.

## Session 15: Dec 6

**Asked Claude Code for:**

- Adding last week to `AI_Journal.md` from my learning log, written in my voice, then pushing it

**Decided:**

- Added Week 8 (Nov 23 – Nov 29) from my Nov 29 learning log and Sessions 13–14 of this log: the travel planning meeting, the mini app photos, reset password, child profiles and the early access form.
- Claude Code drafted it in my voice because I asked it to, even though journal entries are normally written by me. It only used facts from my learning log and this log. I'll reread it and change anything that doesn't sound like me.
- For "got it wrong," used my own phrase from Week 3 ("did not get anything obviously wrong") plus the decisions AI couldn't make for me, instead of making up a mistake.

**Abandoned:**

- Nothing this session.

## Session 16: Dec 6

**Asked Claude Code for:**

- Using a front-end design skill to improve the portfolio site's design

**Decided:**

- There was no `/front-end` command installed, so Claude Code pulled Anthropic's `frontend-design` skill from https://github.com/anthropics/skills and followed it.
- The skill flagged the old look as generic: near-black with one acid-green accent, uppercase mono labels, `//` headings, arrows on links, and identical cards that lift on hover.
- Of three directions (Euler step demo, engineering pad, refine the current look), I picked the Euler step demo. The header is now a slope field for y′ = sin t − y/2. Clicking it starts an Euler's-method path, the step size h can be 1, 0.5, 0.25 or 0.1, and a grey exact-solution curve plus an error readout show how the error depends on h. This ties the site to my numerical methods research.
- New palette: slate ink with one amber accent. New fonts: IBM Plex Sans, with STIX Two for the math.
- The cards became a timeline labeled y₁ to y₅, since the artifacts really are a sequence. The dot is filled when done and half filled when in progress.
- `waves.js` was replaced by `euler.js`. `cards.js`, the About text and my reflections weren't touched.

**Abandoned:**

- The engineering-pad light theme and keeping the green look.
- The terminal prompt (`~/portfolio $ whoami`) and blinking cursor, which didn't fit the new direction.

## Session 17: Dec 6

**Asked Claude Code for:**

- A project rule that Claude explains everything in ASD-STE100 (Simplified Technical English), with diagrams when possible, as beautiful interactive HTML pages

**Decided:**

- Added the rule to "Working with Collins" in `CLAUDE.md`. Short answers stay in the terminal in STE. Longer explanations go in one HTML file per topic in `explainers/`, with an SVG or canvas diagram and controls like step-through buttons.
- `explainers/` is in `.gitignore`, so the explainer pages stay on my machine and don't show up on the public site.
- The pages reuse the site's colors and fonts from `style.css`.

**Abandoned:**

- Nothing this session.

## Session 17: Dec 7

**Asked Claude Code for:**

- Moving the Artifact 5 (CareForAll) card to week 4 of 5 and adding this week's work: voice logging end to end, the updated footer and privacy page, and newer Firebase security rules

**Decided:**

- Set `week` to 4, so the card reads "In progress, week 4 of 5".
- Added one sentence about week 4 after the week 3 sentences, using what I listed. Kept the last sentence about interviewing childcare operators, since that's still our next step.
- Added about 70 words on what I learned this week: using Claude skills to optimize my project, and why the footer and privacy page matter for an app that stores information about children and patients. I gave Claude Code the ideas and asked it to fill them out in my voice, so I'll reread it and change anything that doesn't sound like me.

**Abandoned:**

- Nothing this session.

## Session 18: Dec 13

**Asked Claude Code for:**

- Finding my AI journal and updating the last few weeks from my learning logs, in my voice and following my earlier entries

**Decided:**

- Week 8 was already in the journal, so Claude Code added Week 9 (Nov 30 – Dec 6) from my Dec 6 learning log and Sessions 14–17 of this log: the ASD-STE100 rule, the front-end design skill redesign, and my CareForAll work (voice logging, footer and privacy page, Firebase security rules, README).
- Claude Code drafted it in my voice because I asked it to, using only facts from my learning log and this log. I'll reread it and change anything that doesn't sound like me.
- For "got it wrong," used two close calls instead of making up a mistake: the missing `/front-end` command and the child profiles feature not being in `main` yet.

**Abandoned:**

- Week 10 (Dec 7 – Dec 13). My learning log for this week isn't written yet, so there's nothing to draw from.

## Session 19: Dec 13–14

**Asked Claude Code for:**

1. This week's learning log (`Learning_Log_Reflection_Dec13.docx` and `.pdf` in my TCSS_490 folder), in the same format as earlier weeks, with three Fri/Sat/Sun entries of 60–120 minutes each
2. Fixing my journal using the feedback on my draft: Weeks 3 and 4 said AI got nothing wrong, so look back for the closest call, like my journal rules say
3. Week 10 in the journal, and the 900–1,200 word end-of-quarter write-up in my voice, also as a Word doc
4. Updating the Artifact 5 card with what I learned from my Dec 13 learning log reflection

**Decided:**

- Built the learning log from my Dec 6 log's layout. Activities came from my Black 2 meeting minutes (Dec 12). I gave the days, and the times are estimates in the 60–120 minute range I asked for. Saturday's time is after the 1:00 PM meeting.
- Week 3's closest calls came from Sessions 5–6 of this log: keeping the Artifact 5 card in my own words, and moving the journal instead of copying it. Week 4 used the out-of-scope coding theory methods and knapsack DP table (from my Week 5 entry), plus Sessions 7–8: the 194-word reflection I had cut down, the leftover `[ ]` on the live site, and the restored NOTES.md sessions.
- For Week 10's "got it wrong," used the docx skill's PDF converter failing (`No module named 'defusedxml'`) and switching to Word to export the PDF.
- The write-up (1,075 words) follows my outline and adds Weeks 8–10. My outline stays in the journal inside a hidden comment. The Word doc is `AI_Journal_End_of_Quarter_Writeup.docx` in my TCSS_490 folder.
- Claude Code drafted all of this in my voice because I asked it to, using only facts from my journal, this log, my learning logs and my meeting minutes. I'll reread it and change anything that doesn't sound like me.

- Artifact 5 card moved to week 5 of 5. Added offline check-in and what I learned from it, and changed the last sentence from "interviewing them is still our next step" to sharing a demo and interviewing the operators. Kept the status `"in-progress"` until I decide the artifact is finished.

**Abandoned:**

- The docx skill's own PDF converter, since it needs a Python package that isn't installed here.

## Session 20: Dec 16

**Asked Claude Code for:**

1. A card for my Day Planner, an extra artifact (+0.3) I'm submitting to Extra Artifact 1 on Canvas. Its build log is in `day-planner/NOTES.md`.

**Decided:**

- Added an optional `extra: true` field to cards. `script.js` shows those cards as "Extra artifact N" with an x label instead of y, so they don't get mixed up with Artifacts 1–5.
- The Day Planner card is `"in-progress"`, and its reflection says [YOUR TURN] until I write it.

## Session 21: Dec 16

**Asked Claude Code for:**

1. Adding the CareForAll demo video (already made) to the repo and linking it from the Artifact 5 card, for the Canvas demo video assignment.

**Decided:**

- Moved `careforall_class_demo.mp4` (6 MB, about 2:00) into a new `demo/` folder, well under GitHub's 100 MB file limit.
- Added an optional `video` field to cards. `script.js` shows it as a "Watch demo video" link next to "View artifact." The path is relative, so it works locally and on GitHub Pages.

**Still open:**

- The assignment says the video must be made by a script in `demo/`. No script is in the repo yet.
- The length shows as 2:00 in Windows, right at the 120-second limit. Captions still need a check.

## Session 22: Dec 17

**Asked Claude Code for:**

1. Replacing the demo video with a new one, `careforall-demo.mp4`, and pushing it.

**Decided:**

- Moved the new video (5.2 MB, 1:57) from `care-for-all/frontend/src/` into `demo/`, where it was untracked. This fixes the length problem from Session 21.
- Deleted the old `demo/careforall_class_demo.mp4` and pointed the card's `video` field at the new file.

## Next steps

- [x] Put an idea in the Artifact 5 card (it currently says "NO IDEA YET")
- [x] Set the Artifact 4 card's `status` to `"idea"` (it's empty, so it doesn't get the dashed border)
- [ ] Confirm the live link is submitted on Canvas
- [x] Decide whether to keep Euler's method in the header or swap in another equation
- [ ] Write the Artifact 2 reflection in `cards.js` (it currently says [YOUR TURN]), then push and submit the site link on Canvas
