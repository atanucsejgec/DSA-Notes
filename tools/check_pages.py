#!/usr/bin/env python3
"""Compile and run every C/C++ code block that has an output block, and compare.

    python3 -I tools/check_pages.py sections/*.html

A <pre class="code" data-file="x.c|x.cpp"> directly followed by <pre class="output"> is checked:
the program is compiled (gcc -std=c17 / g++ -std=c++17, -Wall) and its stdout must match the
output text (tags stripped, trailing spaces ignored). Skipped: outputs with data-nocheck or
data-random. Typed input: put it in data-stdin="..." on the output (\\n for new lines); the
<span class="in"> text in the output is shown to the reader but removed before comparing.
Code blocks without data-file, or whose file is not .c/.cpp, are not compiled.
Exit code 1 if any block fails.
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

PAIR = re.compile(
    r'<pre ([^>]*class="code"[^>]*)>((?:(?!</pre>).)*)</pre>\s*<pre ([^>]*class="output"[^>]*)>(.*?)</pre>', re.S)
ATTR = re.compile(r'([\w-]+)(?:="([^"]*)")?')


def attrs(s):
    return {k: (v if v is not None else '') for k, v in ATTR.findall(s)}


def text(s, drop_input=True):
    if drop_input:
        s = re.sub(r'<span class="in">.*?</span>', '', s, flags=re.S)
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s)


def norm(s):
    return '\n'.join(l.rstrip() for l in s.strip('\n').split('\n')).strip()


def run(file, code, stdin):
    with tempfile.TemporaryDirectory() as d:
        src = Path(d) / file
        src.write_text(code)
        exe = Path(d) / 'a.out'
        cc = ['gcc', '-std=c17'] if file.endswith('.c') else ['g++', '-std=c++17']
        c = subprocess.run(cc + ['-O0', '-Wall', '-o', str(exe), str(src), '-lm'],
                           capture_output=True, text=True)
        if c.returncode:
            return None, c.stderr
        try:
            r = subprocess.run([str(exe)], input=stdin, capture_output=True, text=True, timeout=10)
        except subprocess.TimeoutExpired:
            return None, 'timeout (10 s)'
        return r.stdout, c.stderr


def main(paths):
    bad = total = 0
    for p in paths:
        page = Path(p).read_text()
        for m in PAIR.finditer(page):
            ca, code, oa, out = attrs(m[1]), m[2], attrs(m[3]), m[4]
            file = ca.get('data-file', '')
            if not re.search(r'\.(c|cpp)$', file) or 'data-nocheck' in oa or 'data-random' in oa:
                continue
            total += 1
            line = page[:m.start()].count('\n') + 1
            stdin = html.unescape(oa.get('data-stdin', '')).replace('\\n', '\n')
            got, err = run(file, text(code, False), stdin)
            want = norm(text(out))
            if got is None:
                bad += 1
                print(f'✗ {p}:{line} {file}: does not compile/run\n{err}')
            elif norm(got) != want:
                bad += 1
                print(f'✗ {p}:{line} {file}: output differs\n--- page\n{want}\n--- real\n{norm(got)}\n')
            elif 'warning' in err:
                print(f'⚠ {p}:{line} {file}: compiler warning\n{err}')
    print(f'{total - bad}/{total} code blocks OK')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
