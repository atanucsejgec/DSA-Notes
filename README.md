# 🧠 DSA Notes

My notes for the Udemy course **Mastering Data Structures & Algorithms using C and C++**, written for
**VS Code + gcc/g++ on Linux** (not CodeBlocks / Dev-C++ like the videos).
Live site: **https://atanu.tech/DSA-Notes/**

Each section page has: explanations checked against the course videos, SVG diagrams, compiled-and-verified C/C++
programs with real output, an interactive "Try it" visualiser, practice tasks with solutions, LeetCode problems
(tick them as solved), a quiz and a cheat sheet.

Also on the site:
- 🎬 [Visual algorithms](https://atanu.tech/DSA-Notes/visual.html): 50 algorithms you step through line by line (code left, array/list/tree/graph right), with your own input; every step is checked against the real C program (`node tools/check_visual.mjs`)
- 🔁 [Revision quiz](https://atanu.tech/DSA-Notes/revise.html): mixed questions from every section, repeats the ones you get wrong
- 🔎 [Search all notes](https://atanu.tech/DSA-Notes/search.html)
- 📄 [All cheat sheets on one printable page](https://atanu.tech/DSA-Notes/cheatsheets.html)
- 📁 [`code/`](code/): every program as a file, plus `practice/` starters — open in VS Code, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> to build and run


| # | Section | Notes |
|---|---------|-------|
| 1 | Before we start & essential C/C++ | [s01](https://atanu.tech/DSA-Notes/sections/s01.html) |
| 2 | VS Code setup for C & C++ | [s02](https://atanu.tech/DSA-Notes/sections/s02.html) |
| 3 | Introduction: memory, ADT, complexity | [s03](https://atanu.tech/DSA-Notes/sections/s03.html) |
| 4 | Recursion | [s04](https://atanu.tech/DSA-Notes/sections/s04.html) |
| 5 | Arrays representations | [s05](https://atanu.tech/DSA-Notes/sections/s05.html) |
| 6 | Array ADT | [s06](https://atanu.tech/DSA-Notes/sections/s06.html) |
| 7 | Strings | [s07](https://atanu.tech/DSA-Notes/sections/s07.html) |
| 8 | Matrices | [s08](https://atanu.tech/DSA-Notes/sections/s08.html) |
| 9 | Sparse matrix & polynomial | [s09](https://atanu.tech/DSA-Notes/sections/s09.html) |
| 10 | Linked list | [s10](https://atanu.tech/DSA-Notes/sections/s10.html) |
| 11 | Sparse matrix & polynomial using linked list | [s11](https://atanu.tech/DSA-Notes/sections/s11.html) |
| 12 | Stack | [s12](https://atanu.tech/DSA-Notes/sections/s12.html) |
| 13 | Queues | [s13](https://atanu.tech/DSA-Notes/sections/s13.html) |
| 14 | Trees | [s14](https://atanu.tech/DSA-Notes/sections/s14.html) |
| 15 | Binary search trees | [s15](https://atanu.tech/DSA-Notes/sections/s15.html) |
| 16 | AVL trees | [s16](https://atanu.tech/DSA-Notes/sections/s16.html) |
| 17 | Search trees: 2-3, 2-3-4, red-black | [s17](https://atanu.tech/DSA-Notes/sections/s17.html) |
| 18 | Heap | [s18](https://atanu.tech/DSA-Notes/sections/s18.html) |
| 19 | Sorting techniques | [s19](https://atanu.tech/DSA-Notes/sections/s19.html) |
| 20 | Hashing | [s20](https://atanu.tech/DSA-Notes/sections/s20.html) |
| 21 | Graphs | [s21](https://atanu.tech/DSA-Notes/sections/s21.html) |
| 22 | Asymptotic notations | [s22](https://atanu.tech/DSA-Notes/sections/s22.html) |
| 23 | Cheat sheet & interview roadmap | [s23](https://atanu.tech/DSA-Notes/sections/s23.html) |

All programs as files (open in VS Code): [`code/`](code/) — rebuilt with `python3 -I tools/export_code.py`.

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
Check every code block: `python3 -I tools/check_pages.py sections/*.html`.
