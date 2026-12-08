# CLAUDE.md: DSA Notes

The user is learning DSA from the Udemy course **Mastering Data Structures & Algorithms using C and C++**
(Abdul Bari). This repo is their notes website (plain HTML/CSS/JS, no build step, GitHub Pages).
Repo: `git@github-personal:atanucsejgec/DSA-Notes.git`, branch `main`.
Sister sites with the same look: `../Python` (Python-Notes), `../Full Stack`.

The user writes code **only in VS Code** on Linux (gcc/g++ 15), never CodeBlocks / Dev-C++ / Xcode / Visual Studio
like the videos. Every page shows the VS Code way (`main.c` / `main.cpp`, terminal `gcc`/`g++`, gdb debugging).

## 📁 Repo

| Path | Role |
|------|------|
| `index.html` | Home: section grid, study plan, VS Code setup |
| `revise.html`, `search.html`, `cheatsheets.html` | Built in the browser from the section pages (`.quiz` cards, all text, `section.summary`). Keep those classes |
| `visual.html`, `assets/visual*.{js,css}`, `visual/lessons/*.js` | 🎬 Visual algorithms: step player (code left, picture right, own input). Lesson format at the top of `assets/visual-core.js`. `visual.html` loads every lesson file |
| `tools/check_visual.mjs [id…]` | Runs every lesson's trace and compiles code + main(input) for the default + 6 random inputs (`-Wall -Wextra -Werror`); the C output must equal the trace output. Writes `visual/index.json` ("Watch it" links on section pages). Must pass before commit |
| `sections.json` | Drives sidebar, grid, prev/next: `{sec, title, part, file, tags}` |
| `sections/sNN.html` | One page per section. **Copy the structure of `sections/_template.html`** |
| `assets/styles.css`, `assets/app.js` | Shared look + logic. Bump `?v=` in every page when they change |
| `tools/check_pages.py sections/*.html` | Compiles every `.c`/`.cpp` code block that has an output block and compares stdout. Must pass before commit |
| `tools/export_code.py` | Rebuilds `code/` (every program as a file, `practice/` starters, `.vscode` build/debug config). Run after changing pages |
| `tools/quiz.py <file.html>` | Print a course quiz: questions, options, `*` correct answer |
| `transcripts/sNN/*.txt` | Whisper transcripts of the videos (gitignored). Made with `~/Desktop/Whisper GPU/transcribe -o transcripts/sNN "<course folder>"` |

## 🎬 Course files

`/run/media/atanu-linux/New Volume/Cource/Mastering Data Structures & Algorithms using C and C++ -@udemyrip/NN - Name -@udemyrip/`:
`.mp4` videos (no subtitles → Whisper), `.pdf` slides/code (`pdftotext file.pdf -` gives the code as text),
`.txt` code files, `NNN Name.html` quizzes (`python3 -I tools/quiz.py`).
Transcript folder `transcripts/sNN` uses the **course** folder number (s05 = "05 - Recursion"); Whisper may loop on a phrase, skip repeats.

Site section ↔ course folder: s01 ← 01+02, s02 ← 03, s03 ← 04, s04 ← 05, s05 ← 06, s06 ← 07, s07 ← 08, s08 ← 09,
s09 ← 10, s10 ← 11, s11 ← 12, s12 ← 13, s13 ← 14, s14 ← 15, s15 ← 16, s16 ← 17, s17 ← 18, s18 ← 19,
s19 ← 20, s20 ← 21, s21 ← 22, s22 ← 23, s23 = own cheat sheet + interview roadmap.

## ✍️ Section page style

Order: meta line (`Section N · Part · Course folder "…"`) + `h1` + `.lead` → `.learn` box → `.box.vscode` (Video vs VS Code,
only when different) → numbered concept `h2`s with `id` (each lesson group of the folder; they form "On this page")
→ 🏋️ Practice (`.task`, 2–4 own tasks with solutions in `details.solution`) → 🎯 Interview problems (`table.problems`,
real LeetCode/GFG links, 4–8 problems) → 📝 Quiz (`.quiz-tools` + `.quiz` cards: course quiz questions + own) →
`section.summary` cheat sheet (operations + complexities).

Markup the app enhances:
- `<pre class="code" data-file="x.c|x.cpp">` (escape `<>&`) → editor with line numbers, C/C++ highlighting, Copy.
  `data-lang="shell"` for terminal commands.
- `<pre class="output">` **directly after** a code block becomes "▶ Show output" (`data-open` = shown by default).
  It must be what the program really prints. Typed input: show it as `<span class="in">5</span>` and give the same
  input in `data-stdin="5\n"`. Random/address-printing output: `data-random`. Code that cannot run alone: `data-nocheck`.
- Code must compile cleanly with `gcc -std=c17 -Wall` / `g++ -std=c++17 -Wall` (no warnings). Prefer complete programs.
- Complexity badges: `<span class="cx good|bad">O(n)</span>`.
- `.box.tip|warn|info|vscode` with `.box-title`; `figure.diagram` with inline SVG (classes `svg-ink`, `svg-muted`,
  `svg-box`, `svg-mark`, `svg-line`, `mono`) for every idea worth a picture (memory layouts, pointers, trees, traces).
- `.viz` interactive visualisers ("Try it"): plain JS in a `<script>` at the page bottom after app.js, classes
  `viz-controls`, `viz-stage`, `cell` (`hl`, `ok`, `dim`), `viz-log`. At least one per section where it helps.
- Mark extras not in the video with "🔍 Not in the video" (STL equivalents, interview tricks, edge cases).

## Progress
- 2026-12-01: site built and live (https://atanu.tech/DSA-Notes/). All 23 sections written from course PDFs/code/quizzes
  (transcripts did not exist yet), 250+ programs verified by the checker.
- Checked against the video transcripts: all sections (s10 on 2026-12-08). All known doubts resolved.
- 2026-12-08: added `code/` (programs, practice starters, VS Code config), `revise.html` (mixed quiz, stats in localStorage
  `dsaReviseStats`), `search.html` (full-text), `cheatsheets.html`, solved ticks on problem tables (`dsaSolved`),
  correctness audit of all pages (~20 fixes).
- 2026-12-08: added 🎬 `visual.html` (like PostgreSQL_Notes' Visual SQL): every on-screen value comes from trace(), checked
  against the real C program. Open a step directly with `visual.html#<id>/<step>`. Test locally with
  `python3 -m http.server` + headless `google-chrome --screenshot` (achrome can't open localhost).
