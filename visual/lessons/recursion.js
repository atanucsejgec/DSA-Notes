/* 🎬 Visual lessons: recursion (sections 3, 4). Format: see assets/visual-core.js */

/* ---------- 1. calling phase and returning phase (both.c) ---------- */
VIS.add({
  id: 'recursion-phases', sec: 4, order: 1, cat: 'Recursion', title: 'Calling phase and returning phase',
  intro: 'A recursive call **pauses** the current call until the new one finishes. Work written **before** the call runs while the calls go down (calling phase, like head-first printing `3 2 1`); work written **after** the call runs while they come back (returning phase, `1 2 3`).',
  file: 'both.c',
  code: `
void fun(int n) {
    if (n > 0) {
        printf("call %d  ", n);
        fun(n - 1);
        printf("return %d  ", n);
    }
}`,
  main: (inp) => `
int main(void) {
    fun(${inp.n});
    printf("\\n");
    return 0;
}`,
  input: { n: 3 },
  fields: [{ name: 'n', type: 'int', label: 'n', min: 0, max: 6 }],
  random() { return { n: Math.floor(Math.random() * 7) }; },
  trace({ n: N }, t) {
    const frames = [], nodes = {}, cls = {};
    let phase = 'Calling phase: the calls go **down**';
    const pic = () => [
      t.calls(frames.map((n) => `fun(n = ${n})`)),
      t.tree(nodes, 'c' + N, { cls, title: 'Tracing tree (n of each call)' }),
      t.note(phase, { title: 'Phase' }),
    ];
    const rec = (n) => {
      frames.push(n);
      nodes['c' + n] = { v: n, l: null, r: null };
      if (n < N) nodes['c' + (n + 1)].r = 'c' + n;
      Object.keys(cls).forEach((k) => { if (cls[k] === 'hl') cls[k] = 'mark'; });
      cls['c' + n] = 'hl';
      if (n > 0) {
        t.step('if (n > 0)', `New call **fun(${n})**: ${n} > 0 is true, so go inside.`, { n }, pic());
        t.print(`call ${n}  `);
        t.step('printf("call', `Print **call ${n}** now, **before** the next call: this line runs in the calling phase.`, { n }, pic());
        t.step('fun(n - 1);', `fun(${n}) **pauses** on this line and calls fun(${n - 1}). Its own n = ${n} stays saved in its frame.`, { n }, pic());
        rec(n - 1);
        cls['c' + n] = 'hl';
        t.print(`return ${n}  `);
        t.step('printf("return', `Back in **fun(${n})**: fun(${n - 1}) has finished. It goes on **after** the call and prints **return ${n}**.`, { n }, pic());
        frames.pop();
        cls['c' + n] = 'ok';
        t.step(7, `fun(${n}) ends: its frame is removed from the stack${frames.length ? ` and fun(${frames[frames.length - 1]}) continues` : ''}.`, { n }, pic());
      } else {
        t.step('if (n > 0)', `New call **fun(0)**: 0 > 0 is false. This is the **base case**: nothing to do, no more calls.`, { n }, pic());
        frames.pop();
        cls['c' + n] = 'ok';
        phase = frames.length ? 'Returning phase: the calls come **back up**' : 'Done';
        t.step(7, frames.length ? `fun(0) ends. The calls stop going down: the **returning phase** starts. fun(1) continues after its call.` : 'fun(0) ends. It was the only call, so main continues.', { n }, pic());
      }
    };
    rec(N);
    phase = 'Done: back in main';
    t.print('\n');
    t.step(7, `All ${N + 1} calls have ended. Output: "call" lines in the order ${N}…1, "return" lines in the order 1…${N}.`, {}, pic());
  },
  tips: [
    'fun(n) makes **n + 1 calls** (n down to 0): time **O(n)**, stack space **O(n)** (one frame per call that is still waiting).',
    'Code before the call = **head of the trace, calling phase**; code after the call = **returning phase**. Print before → `3 2 1`, print after → `1 2 3`.',
    'Tail recursion (the call is the last thing) can be turned into a loop easily; the compiler may even do it for you (gcc -O2).',
  ],
});

/* ---------- 2. factorial: the stack grows, then values return ---------- */
VIS.add({
  id: 'factorial-rec', sec: 4, order: 2, cat: 'Recursion', title: 'Factorial: the stack grows, then values come back',
  intro: '`fact(n) = fact(n − 1) × n` with `fact(0) = 1`. The multiplication is written **after** the call, so nothing is multiplied while the calls go down; every product is done in the returning phase.',
  file: 'fact.c',
  code: `
int fact(int n) {
    if (n == 0) return 1;
    return fact(n - 1) * n;
}`,
  main: (inp) => `
int main(void) {
    printf("fact(%d) = %d\\n", ${inp.n}, fact(${inp.n}));
    return 0;
}`,
  input: { n: 5 },
  fields: [{ name: 'n', type: 'int', label: 'n', min: 0, max: 10 }],
  random() { return { n: Math.floor(Math.random() * 11) }; },
  trace({ n: N }, t) {
    const frames = [], done = [];
    const pic = () => [t.calls(frames.map((f) => f.text), { done, title: 'Call stack (returned values below)' })];
    const rec = (n) => {
      const f = { text: `fact(${n})` };
      frames.push(f);
      if (n === 0) {
        f.text = 'fact(0) → returns 1';
        t.step('if (n == 0)', `New call **fact(0)**: n == 0, the **base case**. Return **1** without another call.`, { n }, pic());
        frames.pop(); done.push('fact(0) = 1');
        return 1;
      }
      t.step('if (n == 0)', `New call **fact(${n})**: ${n} ≠ 0, so it is not the base case.`, { n }, pic());
      f.text = `fact(${n}) = fact(${n - 1}) × ${n}  waiting…`;
      t.step('return fact(n - 1) * n;', `To multiply by ${n}, fact(${n}) first needs **fact(${n - 1})**. It calls it and **waits**.`, { n }, pic());
      const r = rec(n - 1);
      const v = r * n;
      f.text = `fact(${n}) = ${r} × ${n} = ${v}`;
      t.step('return fact(n - 1) * n;', `Back in fact(${n}): fact(${n - 1}) returned **${r}**. Now ${r} × ${n} = **${v}**; return it.`, { n, 'fact(n-1)': r }, pic());
      frames.pop(); done.push(`fact(${n}) = ${v}`);
      return v;
    };
    const res = rec(N);
    t.print(`fact(${N}) = ${res}\n`);
    t.step(1, `All calls have returned. main prints **fact(${N}) = ${res}**.`, { result: res }, pic());
  },
  tips: [
    '**n + 1 calls**, n multiplications: time **O(n)**, stack space **O(n)**. The loop version `for (i = 1; i <= n; i++) f *= i;` needs O(1) space.',
    'Base value is **1**, not 0 (a product must start from 1). Forgetting the base case gives endless calls → stack overflow (segmentation fault).',
    '`int` holds factorials only up to **12!**; 13! overflows. Use `long long` (up to 20!) if you need more.',
  ],
});

/* ---------- 3. Fibonacci: plain tree recursion ---------- */
VIS.add({
  id: 'fib-tree', sec: 4, order: 3, cat: 'Recursion', title: 'Fibonacci tree recursion: how many calls?',
  intro: 'Each call makes **two** calls, so the calls form a tree that grows about ×2 per level. The same small values (fib(2), fib(1)…) are computed again and again: that repeated work makes it **O(2ⁿ)**.',
  file: 'fib.c',
  code: `
int calls = 0;

int rfib(int n) {
    calls++;
    if (n <= 1) return n;
    return rfib(n - 2) + rfib(n - 1);
}`,
  main: (inp) => `
int main(void) {
    int r = rfib(${inp.n});
    printf("rfib(%d) = %d, calls = %d\\n", ${inp.n}, r, calls);
    return 0;
}`,
  input: { n: 5 },
  fields: [{ name: 'n', type: 'int', label: 'n', min: 0, max: 6 }],
  random() { return { n: Math.floor(Math.random() * 7) }; },
  validate(inp) { return inp.n > 6 ? 'n at most 6 (the tree gets too wide)' : ''; },
  trace({ n: N }, t) {
    const nodes = {}, cls = {}, tag = {}, stack = [];
    const cnt = Array(N + 1).fill(0), seen = new Set();
    let calls = 0;
    const cols = ['n'], row = ['calls'];
    for (let k = N; k >= 0; k--) cols.push(String(k));
    const pic = (cur) => {
      for (let k = N; k >= 0; k--) row[N - k + 1] = cnt[k];
      const ccls = {}; if (cur !== undefined) ccls['0,' + (N - cur + 1)] = 'hl';
      return [
        t.tree(nodes, 'r', { cls, tag, title: 'Recursion tree (f3 = rfib(3), tag = returned value)' }),
        t.table(cols, [row], { ccls, rowHead: true, title: 'How many times each rfib(n) was called' }),
        t.calls(stack.map((id) => `rfib(${nodes[id].n})`)),
      ];
    };
    const rec = (n, id, parent, side) => {
      nodes[id] = { v: 'f' + n, n, l: null, r: null };
      if (parent) nodes[parent][side] = id;
      stack.push(id);
      Object.keys(cls).forEach((k) => { if (cls[k] === 'hl') cls[k] = 'mark'; });
      cls[id] = 'hl';
      calls++; cnt[n]++;
      const again = cnt[n] > 1 ? ` rfib(${n}) is called for the **${cnt[n]}${cnt[n] === 2 ? 'nd' : cnt[n] === 3 ? 'rd' : 'th'} time**.` : '';
      const fin = (v) => {
        tag[id] = '=' + v; stack.pop();
        cls[id] = seen.has(n) ? 'bad' : 'ok'; seen.add(n);
        return v;
      };
      if (n <= 1) {
        t.step(['calls++;', 'if (n <= 1)'], `calls = ${calls}. n = ${n} ≤ 1: **base case**, return ${n}.${again}`, { n, calls }, pic(n));
        return fin(n);
      }
      t.step(['calls++;', 'if (n <= 1)'], `calls = ${calls}. n = ${n} > 1: not a base case.${again}`, { n, calls }, pic(n));
      t.step('return rfib', `First call **rfib(${n - 2})** (left child). rfib(${n}) waits.`, { n, calls }, pic(n));
      const a = rec(n - 2, id + 'L', id, 'l');
      cls[id] = 'hl';
      t.step('return rfib', `rfib(${n - 2}) gave **${a}**. Now call **rfib(${n - 1})** (right child).`, { n, calls, 'rfib(n-2)': a }, pic(n));
      const b = rec(n - 1, id + 'R', id, 'r');
      cls[id] = 'hl';
      t.step('return rfib', `rfib(${n - 1}) gave **${b}**. Return ${a} + ${b} = **${a + b}**.`, { n, calls, 'rfib(n-2)': a, 'rfib(n-1)': b }, pic(n));
      return fin(a + b);
    };
    const r = rec(N, 'r', null, null);
    t.print(`rfib(${N}) = ${r}, calls = ${calls}\n`);
    const rep = cnt.reduce((s, c) => s + Math.max(0, c - 1), 0);
    t.step(1, `Done: rfib(${N}) = **${r}** using **${calls} calls**. ${rep} of them (red) recomputed a value that was already found once.`, { calls }, pic());
  },
  tips: [
    'Recurrence T(n) = T(n−1) + T(n−2) + 1 → about **O(2ⁿ)** calls (rfib(10) makes 177 calls, rfib(30) more than 2.6 million). Stack depth is only **O(n)**.',
    'The fix is to remember answers: **memoization** (next lesson) or a simple loop with two variables, both **O(n)**.',
    'LeetCode 509 (Fibonacci Number) and 70 (Climbing Stairs) are this exact recursion: the plain version gets "Time Limit Exceeded" for big n.',
  ],
});

/* ---------- 4. Fibonacci with memoization ---------- */
VIS.add({
  id: 'fib-memo', sec: 4, order: 4, cat: 'Recursion', title: 'Fibonacci with memoization (the F[] table)',
  intro: 'Same recursion, but every answer is stored in the array **F** (−1 = not known yet). Before calling, the code checks F: a value that is already there is used directly, so each rfib(n) is computed **only once**: n + 1 calls instead of about 2ⁿ.',
  file: 'fib.c',
  code: `
int F[50];
int calls = 0;

int mfib(int n) {
    calls++;
    if (n <= 1) { F[n] = n; return n; }
    if (F[n - 2] == -1)
        F[n - 2] = mfib(n - 2);
    if (F[n - 1] == -1)
        F[n - 1] = mfib(n - 1);
    F[n] = F[n - 2] + F[n - 1];
    return F[n];
}`,
  main: (inp) => `
int main(void) {
    for (int i = 0; i < 50; i++) F[i] = -1;
    int r = mfib(${inp.n});
    printf("mfib(%d) = %d, calls = %d\\n", ${inp.n}, r, calls);
    return 0;
}`,
  input: { n: 6 },
  fields: [{ name: 'n', type: 'int', label: 'n', min: 0, max: 12 }],
  random() { return { n: Math.floor(Math.random() * 13) }; },
  trace({ n: N }, t) {
    const F = Array(N + 1).fill(-1), stack = [];
    let calls = 0;
    const pic = (cls = {}) => [
      t.array(F, { cls, title: `F[0..${N}] (−1 = not computed yet)` }),
      t.calls(stack.map((n) => `mfib(${n})`)),
    ];
    t.step(1, `main has filled F with **−1**: no value is known yet. Now it calls mfib(${N}).`, { calls }, pic());
    const rec = (n) => {
      stack.push(n); calls++;
      if (n <= 1) {
        F[n] = n;
        t.step(['calls++;', 'if (n <= 1)'], `calls = ${calls}. mfib(${n}): base case. Store **F[${n}] = ${n}** and return ${n}.`, { n, calls }, pic({ [n]: 'new' }));
        stack.pop();
        return n;
      }
      t.step(['calls++;', 'if (n <= 1)'], `calls = ${calls}. mfib(${n}): n > 1, so look up the two smaller values in F.`, { n, calls }, pic({ [n]: 'mark' }));
      for (const [d, line] of [[2, 'if (F[n - 2] == -1)'], [1, 'if (F[n - 1] == -1)']]) {
        const k = n - d;
        if (F[k] === -1) {
          t.step([line, `F[n - ${d}] = mfib`], `F[${k}] is −1: not known yet, so **call mfib(${k})**. mfib(${n}) waits.`, { n, calls }, pic({ [n]: 'mark', [k]: 'hl' }));
          const v = rec(k);
          F[k] = v;
          t.step(`F[n - ${d}] = mfib`, `Back in mfib(${n}): mfib(${k}) returned ${v}, stored in **F[${k}] = ${v}**.`, { n, calls }, pic({ [n]: 'mark', [k]: 'new' }));
        } else {
          t.step(line, `F[${k}] = ${F[k]} is **already known**: no call needed. This is where memoization saves the work.`, { n, calls }, pic({ [n]: 'mark', [k]: 'ok' }));
        }
      }
      F[n] = F[n - 2] + F[n - 1];
      t.step('F[n] = F[n - 2] + F[n - 1];', `F[${n}] = F[${n - 2}] + F[${n - 1}] = ${F[n - 2]} + ${F[n - 1]} = **${F[n]}**.`, { n, calls }, pic({ [n]: 'new', [n - 2]: 'hl', [n - 1]: 'hl' }));
      t.step('return F[n];', `mfib(${n}) returns **${F[n]}**.`, { n, calls }, pic({ [n]: 'ok' }));
      stack.pop();
      return F[n];
    };
    const r = rec(N);
    t.print(`mfib(${N}) = ${r}, calls = ${calls}\n`);
    t.step(1, `Done: mfib(${N}) = **${r}** with only **${calls} calls** (one per value 0…${N}).`, { calls }, pic());
  },
  tips: [
    'Time **O(n)** (n + 1 calls), space O(n) for F plus O(n) stack. Plain recursion needs about O(2ⁿ) time for the same answer.',
    'Memoization = **top-down dynamic programming**: recursion + a table of answers. Filling F from 0 upwards with a loop is the bottom-up version.',
    'Classic mistake: forgetting to fill F with −1 first. A global array starts with 0s, and 0 looks like a real answer.',
  ],
});

/* ---------- 5. Tower of Hanoi ---------- */
VIS.add({
  id: 'tower-of-hanoi', sec: 4, order: 5, cat: 'Recursion', title: 'Tower of Hanoi',
  intro: 'To move n discs from A to C: move the top **n − 1** discs from A to B (using C), move the **biggest** disc from A to C, then move the n − 1 discs from B to C (using A). The two smaller jobs are the same problem, so recursion does them.',
  file: 'toh.c',
  code: `
void TOH(int n, int A, int B, int C) {
    if (n > 0) {
        TOH(n - 1, A, C, B);
        printf("(%d,%d) ", A, C);
        TOH(n - 1, B, A, C);
    }
}`,
  main: (inp) => `
int main(void) {
    TOH(${inp.n}, 1, 2, 3);
    printf("\\n");
    return 0;
}`,
  input: { n: 3 },
  fields: [{ name: 'n', type: 'int', label: 'Discs n', min: 1, max: 4 }],
  random() { return { n: 1 + Math.floor(Math.random() * 4) }; },
  trace({ n: N }, t) {
    const towers = { 1: [], 2: [], 3: [] }, frames = [];
    for (let d = N; d >= 1; d--) towers[1].push(d);
    const TX = { 1: 50, 2: 200, 3: 350 }, BASE = 170, H = 38;
    let moves = 0;
    const pic = (hl) => {
      const gn = [], ge = [], ncls = {}, tag = {};
      for (const k of [1, 2, 3]) {
        gn.push({ id: 'T' + k, x: TX[k], y: BASE, label: 'T' + k });
        tag['T' + k] = 'tower ' + k;
        ncls['T' + k] = 'dim';
        let below = 'T' + k;
        towers[k].forEach((d, i) => {
          gn.push({ id: 'd' + d, x: TX[k], y: BASE - H * (i + 1), label: String(d) });
          ge.push({ u: below, v: 'd' + d });
          below = 'd' + d;
        });
      }
      if (hl) ncls['d' + hl] = 'hl';
      return [
        t.graph(gn, ge, { ncls, tag, title: `Towers (disc number = size, 1 = smallest) · moves ${moves}` }),
        t.calls(frames.map((f) => `TOH(${f.join(',')})`)),
      ];
    };
    const rec = (n, A, B, C) => {
      frames.push([n, A, B, C]);
      const v = { n, A, B, C };
      if (n === 0) {
        t.step('if (n > 0)', 'n = 0: no discs to move. This call does nothing and returns.', v, pic());
        frames.pop();
        return;
      }
      t.step('if (n > 0)', `TOH(${n},${A},${B},${C}): move **${n} disc${n > 1 ? 's' : ''}** from tower ${A} to tower ${C}, using tower ${B}.`, v, pic());
      t.step('TOH(n - 1, A, C, B);', (n > 1 ? `Step 1: move the top ${n - 1} disc${n - 1 === 1 ? '' : 's'} out of the way, from ${A} to **${B}** (using ${C}). Call TOH(${n - 1},${A},${C},${B}) and wait.` : `Step 1: there is no smaller disc on top of disc 1, but the code still calls TOH(0,${A},${C},${B}); that call does nothing.`), v, pic());
      rec(n - 1, A, C, B);
      towers[C].push(towers[A].pop());
      moves++;
      t.print(`(${A},${C}) `);
      t.step('printf("(%d,%d) "', `Back in TOH(${n},${A},${B},${C}). Step 2: disc **${n}** is now free on top of tower ${A}: move it to tower **${C}**. Print (${A},${C}).`, v, pic(n));
      t.step('TOH(n - 1, B, A, C);', (n > 1 ? `Step 3: bring the ${n - 1} smaller disc${n - 1 === 1 ? '' : 's'} from ${B} onto disc ${n} at **${C}** (using ${A}). Call TOH(${n - 1},${B},${A},${C}).` : `Step 3: no smaller discs to bring back; the call TOH(0,${B},${A},${C}) does nothing.`), v, pic());
      rec(n - 1, B, A, C);
      frames.pop();
      t.step(7, `TOH(${n},${A},${B},${C}) is finished: ${n} disc${n > 1 ? 's are' : ' is'} on tower ${C}.${frames.length ? ' Return to the waiting call.' : ''}`, v, pic());
    };
    rec(N, 1, 2, 3);
    t.print('\n');
    t.step(7, `All ${N} discs are on tower 3 after **${moves} moves** = 2^${N} − 1.`, { moves }, pic());
  },
  tips: [
    'Moves: T(n) = 2T(n−1) + 1 = **2ⁿ − 1** → time **O(2ⁿ)**. Calls: 2ⁿ⁺¹ − 1 (the n = 0 calls do nothing). Stack depth O(n).',
    'Trust the recursion: assume TOH(n − 1, …) works, and only think about the biggest disc. That is how you design any recursive function.',
    'The moves come out in **in-order** of the tracing tree (left call, print, right call). Asked in interviews (GFG "Tower Of Hanoi"); the classic follow-up is "how many moves for 64 discs?" → 2⁶⁴ − 1.',
  ],
});
