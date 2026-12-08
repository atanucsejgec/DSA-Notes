/* 🎬 Visual algorithms: lesson registry + tracer (no DOM; also loaded by tools/check_visual.mjs in node).

   A lesson (visual/lessons/*.js) calls VIS.add({...}):
     id, sec, cat, title, intro        – id is the URL hash (visual.html#binary-search), sec = section number
     lang: 'c' | 'cpp'                 – default 'c'
     code                              – the function(s) shown in the player (the C/C++ that is traced)
     head                              – optional includes/structs NOT shown in the player (default: stdio/stdlib)
     main(inp)                         – returns the main() that runs `code` on input `inp` (used for the full
                                         program and by the checker: its stdout must equal what trace() prints)
     input                             – default input object
     fields                            – [{name, type: 'array'|'int'|'text', label, min, max, maxLen, sorted, distinct}]
     random()                          – optional: a random valid input (the checker tries several)
     trace(inp, t)                     – mirrors the C code step by step with t.step(...), prints with t.print(...)
     tips                              – interview notes (strings, **bold** and `code` allowed)

   t.step(lines, say, vars, views)
     lines : 'snippet' | 'snippet@2' (2nd line containing it) | line number | array of those
     say   : caption (**bold**, `code`)
     vars  : {name: value} shown as chips; changed values are highlighted
     views : array of pictures made with t.array / t.list / t.tree / t.graph / t.stack / t.table / t.calls / t.note
   Everything on screen comes from trace(); the checker compiles code + main and compares the printed output. */
(function (G) {
  'use strict';
  const MAX_STEPS = 600;
  const lessons = [];

  class Tracer {
    constructor(lesson) {
      this.lesson = lesson;
      this.src = lesson.code.replace(/^\n+|\s+$/g, '').split('\n');
      this.steps = [];
      this.out = '';
    }
    line(ref) {
      if (typeof ref === 'number') {
        if (ref < 1 || ref > this.src.length) throw new Error(`${this.lesson.id}: line ${ref} out of range`);
        return ref;
      }
      const m = /^(.*?)(?:@(\d+))?$/.exec(ref);
      const snip = m[1], want = m[2] ? Number(m[2]) : 0;
      const hits = [];
      this.src.forEach((l, i) => { if (l.includes(snip)) hits.push(i + 1); });
      if (!hits.length) throw new Error(`${this.lesson.id}: no code line contains "${snip}"`);
      if (!want && hits.length > 1) throw new Error(`${this.lesson.id}: "${snip}" is on lines ${hits.join(', ')}: add @n`);
      if (want && !hits[want - 1]) throw new Error(`${this.lesson.id}: "${snip}" has no occurrence ${want}`);
      return hits[(want || 1) - 1];
    }
    step(lines, say, vars, views) {
      if (this.steps.length >= MAX_STEPS) throw new Error(`too many steps (over ${MAX_STEPS}): use a smaller input`);
      const ls = (Array.isArray(lines) ? lines : lines == null ? [] : [lines]).map((r) => this.line(r));
      this.steps.push(JSON.parse(JSON.stringify({ lines: ls, say: say || '', vars: vars || {}, views: views || [], out: this.out })));
    }
    print(s) { this.out += s; }

    // ----- pictures -----
    // array: a = values (null = empty cell); o.ptr {name: index}; o.cls {index: 'hl'|'ok'|'bad'|'dim'|'mark'|'new'}
    //        o.keys = stable id per cell (cells with the same key slide when they move); o.title; o.from (first index shown)
    array(a, o = {}) { return { kind: 'array', a: a.slice(), ptr: o.ptr || {}, cls: o.cls || {}, keys: o.keys ? o.keys.slice() : null, title: o.title || '', from: o.from || 0, note: o.note || '' }; }
    // list: nodes {id: {v, next}} (next = id or null), order = ids left to right; o.ptr {name: id}; o.cls {id: cls}
    //       o.at {id: [slot, row]} to place a node elsewhere (e.g. a new node under the list)
    list(nodes, order, o = {}) { return { kind: 'list', nodes, order: order.slice(), ptr: o.ptr || {}, cls: o.cls || {}, at: o.at || {}, title: o.title || '', note: o.note || '', prev: !!o.prev }; }
    // tree: nodes {id: {v, l, r}}, root id; o.ptr {name: id}; o.cls {id: cls}; o.tag {id: 'small text under the node'}
    tree(nodes, root, o = {}) { return { kind: 'tree', nodes, root, ptr: o.ptr || {}, cls: o.cls || {}, tag: o.tag || {}, title: o.title || '', note: o.note || '' }; }
    // graph: nodes [{id, x, y}] (x 0-400, y 0-240), edges [{u, v, w}]; o.ncls {id: cls}; o.ecls {'u-v': cls}; o.tag {id: text}
    graph(nodes, edges, o = {}) { return { kind: 'graph', nodes, edges, ncls: o.ncls || {}, ecls: o.ecls || {}, tag: o.tag || {}, directed: !!o.directed, title: o.title || '', note: o.note || '' }; }
    // stack: items bottom→top; o.cls {index: cls}; o.keys; o.title; o.label (text under it)
    stack(items, o = {}) { return { kind: 'stack', items: items.slice(), cls: o.cls || {}, keys: o.keys ? o.keys.slice() : null, title: o.title || 'Stack', note: o.note || '' }; }
    // table: cols, rows (2D); o.rcls {row: cls}; o.ccls {'r,c': cls}; o.title
    table(cols, rows, o = {}) { return { kind: 'table', cols: cols.slice(), rows: rows.map((r) => r.slice()), rcls: o.rcls || {}, ccls: o.ccls || {}, title: o.title || '', note: o.note || '', rowHead: !!o.rowHead }; }
    // calls: recursion call stack, frames bottom→top (strings); top frame is highlighted
    calls(frames, o = {}) { return { kind: 'calls', frames: frames.slice(), title: o.title || 'Call stack', note: o.note || '', done: o.done || [] }; }
    note(text, o = {}) { return { kind: 'note', text, title: o.title || '' }; }
  }

  function run(lesson, inp) {
    const t = new Tracer(lesson);
    lesson.trace(JSON.parse(JSON.stringify(inp)), t);
    if (!t.steps.length) throw new Error('trace made no steps');
    return { steps: t.steps, out: t.out, src: t.src };
  }

  // parse/validate user input from the form fields
  function parseInput(lesson, raw) {
    const inp = {};
    for (const f of lesson.fields || []) {
      const s = String(raw[f.name] ?? '').trim();
      if (f.type === 'array') {
        const a = s ? s.split(/[\s,]+/).filter(Boolean).map(Number) : [];
        if (a.some((x) => !Number.isInteger(x))) throw new Error(`${f.label}: whole numbers only, separated by spaces or commas`);
        if (a.length < (f.minLen ?? 1)) throw new Error(`${f.label}: give at least ${f.minLen ?? 1} number(s)`);
        if (a.length > (f.maxLen ?? 12)) throw new Error(`${f.label}: at most ${f.maxLen ?? 12} numbers (so the steps stay readable)`);
        if (a.some((x) => x < (f.min ?? -99) || x > (f.max ?? 999))) throw new Error(`${f.label}: numbers from ${f.min ?? -99} to ${f.max ?? 999}`);
        if (f.sorted && a.some((x, i) => i && a[i - 1] > x)) throw new Error(`${f.label}: must be sorted (smallest first)`);
        if (f.distinct && new Set(a).size !== a.length) throw new Error(`${f.label}: no repeated numbers`);
        inp[f.name] = a;
      } else if (f.type === 'int') {
        const x = Number(s);
        if (!s || !Number.isInteger(x)) throw new Error(`${f.label}: a whole number`);
        if (x < (f.min ?? -99) || x > (f.max ?? 999)) throw new Error(`${f.label}: from ${f.min ?? -99} to ${f.max ?? 999}`);
        inp[f.name] = x;
      } else {
        if (s.length > (f.maxLen ?? 20)) throw new Error(`${f.label}: at most ${f.maxLen ?? 20} characters`);
        if (f.pattern && !new RegExp(f.pattern).test(s)) throw new Error(`${f.label}: ${f.hint || 'not allowed'}`);
        inp[f.name] = s;
      }
    }
    if (lesson.validate) { const err = lesson.validate(inp); if (err) throw new Error(err); }
    return inp;
  }

  const fieldText = (f, v) => (f.type === 'array' ? v.join(' ') : String(v));
  const program = (lesson, inp) => {
    const head = lesson.head ?? (lesson.lang === 'cpp' ? '#include <iostream>\nusing namespace std;\n' : '#include <stdio.h>\n#include <stdlib.h>\n');
    return `${head.replace(/\s+$/, '')}\n\n${lesson.code.replace(/^\n+|\s+$/g, '')}\n\n${lesson.main(inp).replace(/^\n+|\s+$/g, '')}\n`;
  };

  const VIS = { lessons, Tracer, run, parseInput, fieldText, program, add(l) { lessons.push(l); } };
  G.VIS = VIS;
})(typeof window !== 'undefined' ? window : globalThis);
