#!/usr/bin/env node
// Check the 🎬 Visual lessons:  node tools/check_visual.mjs [lesson-id ...]
//  - every visual/lessons/*.js is loaded by visual.html
//  - every lesson has the needed fields, unique id, and trace() runs (all step line references resolve)
//  - for the default input and up to 6 random inputs: code + main(input) compiles with -Wall -Wextra and NO
//    warnings, runs, and prints exactly what trace() printed
//  - writes visual/index.json ({id, title, sec} per lesson) for the "Watch it" links on the section pages
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const only = new Set(process.argv.slice(2));
const ctx = { console, Math, JSON };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/visual-core.js'), 'utf8'), ctx, { filename: 'visual-core.js' });
const html = fs.readFileSync(path.join(ROOT, 'visual.html'), 'utf8');
const files = fs.readdirSync(path.join(ROOT, 'visual/lessons')).filter((f) => f.endsWith('.js')).sort();
let bad = 0;
const fail = (msg) => { bad++; console.log('✗ ' + msg); };
for (const f of files) {
  if (!html.includes(`visual/lessons/${f}`)) fail(`visual.html does not load visual/lessons/${f}`);
  const before = ctx.VIS.lessons.length;
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'visual/lessons', f), 'utf8'), ctx, { filename: f }); }
  catch (e) { fail(`${f}: ${e.message}`); continue; }
  ctx.VIS.lessons.slice(before).forEach((l) => { l._file = f; });
}
const VIS = ctx.VIS;
const ids = new Set();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vis-'));
let ok = 0, runs = 0;
for (const l of VIS.lessons) {
  for (const k of ['id', 'sec', 'title', 'intro', 'code', 'main', 'input', 'trace']) if (l[k] === undefined) fail(`${l.id || l._file}: missing ${k}`);
  if (ids.has(l.id)) fail(`duplicate id ${l.id}`);
  ids.add(l.id);
  if (!/^[a-z0-9-]+$/.test(l.id)) fail(`${l.id}: id must be lowercase-with-dashes`);
  if (!fs.existsSync(path.join(ROOT, `sections/s${String(l.sec).padStart(2, '0')}.html`))) fail(`${l.id}: no section page for sec ${l.sec}`);
  if (only.size && !only.has(l.id)) continue;
  const inputs = [l.input];
  if (l.random) for (let i = 0; i < 6; i++) inputs.push(l.random());
  // the default input must also pass the form's own validation
  try { const raw = {}; (l.fields || []).forEach((f) => { raw[f.name] = VIS.fieldText(f, l.input[f.name]); }); VIS.parseInput(l, raw); }
  catch (e) { fail(`${l.id}: default input fails its own fields check: ${e.message}`); }
  let lessonOk = true;
  for (const inp of inputs) {
    let tr;
    try { tr = VIS.run(l, inp); } catch (e) { fail(`${l.id} ${JSON.stringify(inp)}: trace: ${e.message}`); lessonOk = false; break; }
    for (const s of tr.steps) {
      if (!s.say) { fail(`${l.id}: a step without a caption`); lessonOk = false; break; }
    }
    if (inp === l.input && tr.steps.length > 250) console.log(`  ! ${l.id}: ${tr.steps.length} steps for the default input (long)`);
    const ext = l.lang === 'cpp' ? 'cpp' : 'c';
    const src = path.join(tmp, `${l.id}.${ext}`), exe = path.join(tmp, l.id);
    fs.writeFileSync(src, VIS.program(l, inp));
    const cc = ext === 'c' ? ['gcc', ['-std=c17', '-Wall', '-Wextra', src, '-o', exe, '-lm']] : ['g++', ['-std=c++17', '-Wall', '-Wextra', src, '-o', exe]];
    try { execFileSync(cc[0], [...cc[1], '-Werror'], { stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (e) { fail(`${l.id}: compile failed or warned:\n${e.stderr}\n--- program ---\n${VIS.program(l, inp)}`); lessonOk = false; break; }
    let out;
    try { out = execFileSync(exe, { encoding: 'utf8', timeout: 5000 }); }
    catch (e) { fail(`${l.id} ${JSON.stringify(inp)}: program crashed or timed out`); lessonOk = false; break; }
    runs++;
    if (out !== tr.out) {
      fail(`${l.id} input ${JSON.stringify(inp)}:\n  C printed    ${JSON.stringify(out)}\n  trace printed ${JSON.stringify(tr.out)}`);
      lessonOk = false; break;
    }
  }
  if (lessonOk) ok++;
}
fs.rmSync(tmp, { recursive: true, force: true });
const index = VIS.lessons.map((l) => ({ id: l.id, title: l.title, sec: l.sec }))
  .sort((a, b) => a.sec - b.sec);
if (!only.size) fs.writeFileSync(path.join(ROOT, 'visual/index.json'), JSON.stringify(index, null, 0).replace(/},{/g, '},\n{') + '\n');
console.log(`${ok}/${only.size ? only.size : VIS.lessons.length} lessons OK (${runs} program runs compared)${bad ? `, ${bad} problem(s)` : ''}`);
process.exit(bad ? 1 : 0);
