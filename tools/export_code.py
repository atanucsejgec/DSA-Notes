#!/usr/bin/env python3
"""Export every C/C++ program on the site into code/sNN/ so it can be opened and run in VS Code.

    python3 -I tools/export_code.py

Each <pre class="code" data-file="x.c|x.cpp"> becomes code/sNN/NN-x.c (numbered in page order; same names get
-2, -3 ...). Blocks marked data-nocheck on their output, or that are not a full program (no main), go into
code/sNN/snippets/. code/README.md lists everything. The folder is rebuilt from scratch each run.
"""
import html
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'code'
CODE = re.compile(r'<pre ([^>]*class="code"[^>]*)>((?:(?!</pre>).)*)</pre>(\s*<pre ([^>]*class="output"[^>]*)>)?', re.S)
TITLE = re.compile(r'<h1>(.*?)</h1>', re.S)

TASKS = """{
  // Ctrl+Shift+B: compile the open file (gcc for .c, g++ for .cpp) and run it in the terminal.
  "version": "2.0.0",
  "tasks": [
    {
      "label": "build current file",
      "type": "shell",
      "command": "mkdir -p '${workspaceFolder}/.build' && case '${fileExtname}' in .c) gcc -std=c17 -Wall -Wextra -g -O0 '${file}' -o '${workspaceFolder}/.build/${fileBasenameNoExtension}' -lm ;; *) g++ -std=c++17 -Wall -Wextra -g -O0 '${file}' -o '${workspaceFolder}/.build/${fileBasenameNoExtension}' ;; esac",
      "problemMatcher": ["$gcc"],
      "presentation": { "reveal": "always", "clear": true }
    },
    {
      "label": "build and run current file",
      "type": "shell",
      "command": "'${workspaceFolder}/.build/${fileBasenameNoExtension}'",
      "dependsOn": "build current file",
      "group": { "kind": "build", "isDefault": true },
      "presentation": { "reveal": "always", "focus": true }
    }
  ]
}
"""
LAUNCH = """{
  // F5: build the open file and debug it with gdb (breakpoints: click left of a line number).
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug current file (gdb)",
      "type": "cppdbg",
      "request": "launch",
      "program": "${workspaceFolder}/.build/${fileBasenameNoExtension}",
      "args": [],
      "stopAtEntry": false,
      "cwd": "${fileDirname}",
      "environment": [],
      "externalConsole": false,
      "MIMode": "gdb",
      "miDebuggerPath": "/usr/bin/gdb",
      "setupCommands": [
        { "description": "Pretty printing for STL", "text": "-enable-pretty-printing", "ignoreFailures": true }
      ],
      "preLaunchTask": "build current file"
    }
  ]
}
"""


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    rows = []
    for page in sorted((ROOT / 'sections').glob('s[0-9][0-9].html')):
        sec = page.stem
        src = page.read_text()
        title = html.unescape(re.sub('<[^>]+>', '', TITLE.search(src)[1])).strip()
        n, used, files = 0, {}, []
        for m in CODE.finditer(src):
            attrs = m[1]
            f = re.search(r'data-file="([^"]+)"', attrs)
            if not f or not re.search(r'\.(c|cpp)$', f[1]):
                continue
            code = html.unescape(re.sub(r'<[^>]+>', '', m[2])).strip('\n') + '\n'
            name = Path(f[1]).name
            stem, ext = name.rsplit('.', 1)
            used[name] = used.get(name, 0) + 1
            if used[name] > 1:
                stem = f'{stem}-{used[name]}'
            snippet = 'int main' not in code or (m[4] and 'data-nocheck' in m[4])
            n += 1
            sub = OUT / sec / ('snippets' if snippet else '')
            sub.mkdir(parents=True, exist_ok=True)
            out = sub / f'{n:02d}-{stem}.{ext}'
            out.write_text(code)
            files.append(out.relative_to(OUT / sec).as_posix())
        # practice starters: task text as a comment + empty main, in the language of the solution
        for k, part in enumerate(src.split('<div class="task">')[1:], 1):
            body = part.split('</details>', 1)[0]
            head = re.search(r'<h3>(.*?)</h3>', body, re.S)
            before = body.split('<details', 1)[0]
            text = re.sub(r'<h3>.*?</h3>', '', before, flags=re.S)
            text = re.sub(r'<(?!/?(p|li|br)\b)[^>]+>', '', text)
            text = re.sub(r'</?(p|li|br)[^>]*>', '\n', text)
            text = html.unescape(text)
            lines = [l.strip() for l in text.split('\n') if l.strip()]
            sol = re.search(r'data-file="([^"]+\.(c|cpp))"', body)
            ext = sol[2] if sol else 'c'
            name = html.unescape(re.sub('<[^>]+>', '', head[1])).strip() if head else f'Task {k}'
            slug = re.sub(r'[^a-z0-9]+', '-', re.sub(r'^\d+\.\s*', '', name).lower()).strip('-')[:40]
            wrapped = []
            for l in lines:
                while len(l) > 100:
                    cut = l.rfind(' ', 0, 100)
                    cut = cut if cut > 0 else 100
                    wrapped.append(l[:cut]); l = l[cut:].lstrip()
                wrapped.append(l)
            inc = '#include <iostream>\nusing namespace std;\n' if ext == 'cpp' else '#include <stdio.h>\n#include <stdlib.h>\n'
            stub = ('/*\n * ' + name + f'  (Section {sec[1:]}: {title})\n *\n' +
                    ''.join(f' * {l}\n' for l in wrapped) +
                    ' *\n * Try it yourself first. The solution is on the page under "Show solution".\n */\n' +
                    inc + '\nint main() {\n    // your code here\n    return 0;\n}\n')
            d = OUT / sec / 'practice'
            d.mkdir(parents=True, exist_ok=True)
            out = d / f'{k:02d}-{slug}.{ext}'
            out.write_text(stub)
        rows.append((sec, title, files))
    lines = ['# Code from the DSA notes', '',
             'Every program from the notes site, one folder per section. Open this folder in VS Code.', '',
             'Run a C file: `gcc -std=c17 -Wall file.c -o main -lm && ./main`  ',
             'Run a C++ file: `g++ -std=c++17 -Wall file.cpp -o main && ./main`', '',
             '`snippets/` holds pieces that are not complete programs (or need typed input/addresses).', '',
             '`practice/` holds starter files for the 🏋️ practice tasks: the task as a comment and an empty `main`.', '',
             'In VS Code (File → Open Folder → `code`): **Ctrl+Shift+B** compiles and runs the open file, **F5** debugs it with gdb.', '',
             'Made by `python3 -I tools/export_code.py` from the pages — do not edit here, edit the page.', '',
             '| Section | Topic | Programs |', '|---|---|---|']
    for sec, title, files in rows:
        progs = sum(1 for f in files if not f.startswith('snippets/'))
        lines.append(f'| [{sec}]({sec}/) | {title} | {progs} (+{len(files) - progs} snippets) |')
    (OUT / 'README.md').write_text('\n'.join(lines) + '\n')
    (OUT / '.vscode').mkdir()
    (OUT / '.vscode' / 'tasks.json').write_text(TASKS)
    (OUT / '.vscode' / 'launch.json').write_text(LAUNCH)
    (OUT / '.gitignore').write_text('.build/\n')
    total = sum(len(f) for _, _, f in rows)
    print(f'{total} files written to code/')


if __name__ == '__main__':
    main()
