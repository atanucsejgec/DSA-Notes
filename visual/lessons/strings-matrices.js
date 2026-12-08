/* 🎬 Visual lessons: strings, matrices, sparse matrices and polynomials (sections 7, 8, 9). Format: see assets/visual-core.js */

const STR_NUL = '\\0';
const strCells = (A) => [...A, STR_NUL];
const strRandWord = (n, abc = 'abcdefghijklmnopqrstuvwxyz') => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
const strPal = (s) => s + [...s].reverse().join('').slice(Math.random() < 0.5 ? 0 : 1);

VIS.add({
  id: 'string-reverse', sec: 7, order: 1, cat: 'Strings', title: 'Reverse a string in place (i and j swap)',
  intro: 'First walk with **j** to the `\\0` to find the length, then step back to the last character. Now swap A[i] and A[j] and move both towards the middle. The `\\0` never moves, so the result is still a valid string.',
  file: 'reverse.c',
  head: '#include <stdio.h>\n',
  code: `
void Reverse(char A[]) {
    int i, j;
    for (j = 0; A[j] != '\\0'; j++) { }
    j = j - 1;
    for (i = 0; i < j; i++, j--) { char t = A[i]; A[i] = A[j]; A[j] = t; }
}`,
  main: (inp) => `
int main(void) {
    char A[] = "${inp.s}";
    Reverse(A);
    printf("Reversed: %s\\n", A);
    return 0;
}`,
  input: { s: 'python' },
  fields: [{ name: 's', type: 'text', label: 'String (letters)', maxLen: 12, pattern: '^[A-Za-z]+$', hint: 'letters only, at least one' }],
  random() { return { s: strRandWord(1 + Math.floor(Math.random() * 9)) }; },
  trace({ s }, t) {
    const A = strCells(s), n = s.length, keys = A.map((_, k) => 'c' + k);
    const pic = (ptr, cls = {}) => [t.array(A, { keys, ptr, cls: { [n]: 'dim', ...cls }, title: `char A[] = "${s}" (${n + 1} bytes with the \\0)` })];
    let j = 0;
    for (;;) {
      if (A[j] !== STR_NUL) {
        t.step("for (j = 0; A[j] != '\\0'; j++)", `A[${j}] = '${A[j]}' is not \\0: j++ (counting the length).`, { j }, pic({ j }, { [j]: 'hl' }));
        j++;
      } else {
        t.step("for (j = 0; A[j] != '\\0'; j++)", `A[${j}] is **\\0**: the string ends here, so the length is **${j}**.`, { j }, pic({ j }, { [j]: 'mark' }));
        break;
      }
    }
    j = j - 1;
    t.step('j = j - 1;', `j = ${j}: the **last character** '${A[j]}'. The \\0 must stay at the end.`, { j }, pic({ j }, { [j]: 'hl' }));
    let i = 0;
    const done = {};
    for (;;) {
      if (!(i < j)) {
        t.step('for (i = 0; i < j; i++, j--)', `i = ${i}, j = ${j}: i is not < j, every pair is swapped. Stop.`, { i, j }, pic({ i, j }, done));
        break;
      }
      t.step('for (i = 0; i < j; i++, j--)', `i = ${i} < j = ${j}: swap '${A[i]}' and '${A[j]}'.`, { i, j }, pic({ i, j }, { ...done, [i]: 'hl', [j]: 'hl' }));
      const c = A[i];
      [A[i], A[j]] = [A[j], A[i]];
      [keys[i], keys[j]] = [keys[j], keys[i]];
      done[i] = 'ok'; done[j] = 'ok';
      t.step('char t = A[i];', `t = '${c}'; A[${i}] = '${A[i]}'; A[${j}] = '${c}'. Then i++ and j--.`, { i, j, t: `'${c}'` }, pic({ i, j }, done));
      i++; j--;
    }
    t.print(`Reversed: ${s.split('').reverse().join('')}\n`);
  },
  tips: [
    'Time **O(n)**: one pass to find the length, n/2 swaps. Extra space **O(1)**.',
    'Declare the string as an **array** (`char A[] = "python";`). With `char *A = "python";` the text is read-only and the swap crashes.',
    'Method 1 copies A backwards into B; there you must write `B[j] = \'\\0\'` yourself. LeetCode 344 (Reverse String).',
  ],
});

VIS.add({
  id: 'string-palindrome', sec: 7, order: 2, cat: 'Strings', title: 'Palindrome check (i from the start, k from the end)',
  intro: 'A palindrome reads the same backwards ("madam"). Compare the first and the last character, then the second and the second-last, and so on. One mismatch is enough to say **no**.',
  file: 'compare.c',
  head: '#include <stdio.h>\n',
  code: `
int isPalindrome(const char *A) {
    int j = 0;
    while (A[j] != '\\0') j++;
    for (int i = 0, k = j - 1; i < k; i++, k--)
        if (A[i] != A[k]) return 0;
    return 1;
}`,
  main: (inp) => `
int main(void) {
    printf("%s palindrome? %s\\n", "${inp.s}", isPalindrome("${inp.s}") ? "yes" : "no");
    return 0;
}`,
  input: { s: 'madam' },
  fields: [{ name: 's', type: 'text', label: 'String (letters)', maxLen: 12, pattern: '^[A-Za-z]+$', hint: 'letters only, at least one' }],
  random() {
    const w = strRandWord(1 + Math.floor(Math.random() * 5), 'abcde');
    return { s: Math.random() < 0.6 ? strPal(w) : strRandWord(2 + Math.floor(Math.random() * 6), 'abc') };
  },
  trace({ s }, t) {
    const A = strCells(s), n = s.length;
    const pic = (ptr, cls = {}) => [t.array(A, { ptr, cls: { [n]: 'dim', ...cls }, title: `A = "${s}"` })];
    let j = 0;
    for (;;) {
      if (A[j] !== STR_NUL) {
        t.step("while (A[j] != '\\0') j++;", `A[${j}] = '${A[j]}': not the end, j++.`, { j }, pic({ j }, { [j]: 'hl' }));
        j++;
      } else {
        t.step("while (A[j] != '\\0') j++;", `A[${j}] is **\\0**: length = ${j}.`, { j }, pic({ j }, { [j]: 'mark' }));
        break;
      }
    }
    let i = 0, k = j - 1;
    const done = {};
    for (;;) {
      if (!(i < k)) {
        t.step('for (int i = 0, k = j - 1; i < k; i++, k--)', `i = ${i}, k = ${k}: i is not < k, all pairs matched.`, { j, i, k }, pic({ i, k }, { ...done, ...(i === k ? { [i]: 'ok' } : {}) }));
        t.step('return 1;', `Every pair was equal: **"${s}" is a palindrome**, return 1.`, { j, i, k }, pic({}, Object.fromEntries([...s].map((_, x) => [x, 'ok']))));
        t.print(`${s} palindrome? yes\n`);
        return;
      }
      t.step('for (int i = 0, k = j - 1; i < k; i++, k--)', `i = ${i} < k = ${k}: compare A[${i}] and A[${k}].`, { j, i, k }, pic({ i, k }, done));
      if (A[i] !== A[k]) {
        t.step('if (A[i] != A[k]) return 0;', `'${A[i]}' ≠ '${A[k]}': **not a palindrome**, return 0 at once.`, { j, i, k }, pic({ i, k }, { ...done, [i]: 'bad', [k]: 'bad' }));
        t.print(`${s} palindrome? no\n`);
        return;
      }
      done[i] = 'ok'; done[k] = 'ok';
      t.step('if (A[i] != A[k]) return 0;', `'${A[i]}' = '${A[k]}': this pair matches. i++, k--.`, { j, i, k }, pic({ i, k }, done));
      i++; k--;
    }
  },
  tips: [
    'Time **O(n)**, space **O(1)**. The other way (reverse into B, then compare A with B) needs O(n) extra space.',
    'It is **case-sensitive**: "Madam" is not a palindrome here because \'M\' (77) ≠ \'m\' (109). Convert case first to ignore it.',
    'LeetCode 125 (Valid Palindrome) skips non-letters and ignores case: same two-index loop with extra `while` skips.',
  ],
});

VIS.add({
  id: 'string-dup-bits', sec: 7, order: 3, cat: 'Strings', title: 'Duplicates with bits (masking and merging)',
  intro: 'One `int` H has 32 bits; bit k says "letter \'a\' + k was seen". For each letter make **x = 1 << k**. **x & H** (masking) tells if the bit is already on: then the letter is a duplicate. Otherwise **H = x | H** (merging) turns it on.',
  file: 'dup_bits.c',
  head: '#include <stdio.h>\n',
  code: `
void Duplicates(char A[]) {
    int H = 0;                         // 32 bits, we use 26
    for (int i = 0; A[i] != '\\0'; i++) {
        int x = 1 << (A[i] - 97);      // bit for this letter
        if ((x & H) > 0)               // masking: already seen?
            printf("%c is duplicate\\n", A[i]);
        else
            H = x | H;                 // merging: mark as seen
    }
}`,
  main: (inp) => `
int main(void) {
    char A[] = "${inp.s}";
    Duplicates(A);
    return 0;
}`,
  input: { s: 'finding' },
  fields: [{ name: 's', type: 'text', label: 'String (lowercase letters)', maxLen: 12, pattern: '^[a-z]+$', hint: 'lowercase letters a–z only' }],
  random() { return { s: strRandWord(3 + Math.floor(Math.random() * 7), Math.random() < 0.5 ? 'abcdefgh' : 'abcdefghijklmnopqrstuvwxyz') }; },
  trace({ s }, t) {
    const A = strCells(s), n = s.length;
    const used = [...new Set([...s].map((c) => c.charCodeAt(0) - 97))].sort((a, b) => a - b);
    const letters = used.map((k) => String.fromCharCode(97 + k));
    const col = (k) => used.indexOf(k) + 1;
    let H = 0;
    const bits = (v) => used.map((k) => ((v >> k) & 1));
    const pic = (i, x, cls = {}, rc = {}) => {
      const rows = [['bit', ...used], ['H', ...bits(H)]];
      if (x !== undefined) rows.push(['x', ...bits(x)]);
      return [
        t.array(A, { ptr: i !== undefined ? { i } : {}, cls: { [n]: 'dim', ...cls }, title: `A = "${s}"` }),
        t.table(['', ...letters], rows, { rowHead: true, ccls: rc, title: `H = ${H}${x !== undefined ? `, x = ${x}` : ''}`, note: 'only the letters of A are shown; every other bit of H stays 0' }),
      ];
    };
    const onBits = () => { const c = {}; used.forEach((k) => { if ((H >> k) & 1) c['1,' + col(k)] = 'ok'; }); return c; };
    t.step('int H = 0;', '**H = 0**: all bits are off, no letter seen yet.', { H }, pic());
    for (let i = 0; ; i++) {
      if (A[i] === STR_NUL) {
        t.step("for (int i = 0; A[i] != '\\0'; i++)", `A[${i}] is \\0: the string is finished.`, { H, i }, pic(i, {}, onBits()));
        break;
      }
      const k = s.charCodeAt(i) - 97, x = 1 << k;
      t.step('int x = 1 << (A[i] - 97);', `'${A[i]}' − 97 = ${k}, so x = 1 << ${k} = **${x}**: only bit ${k} is on.`, { H, i, x }, pic(i, x, { [i]: 'hl' }, { ...onBits(), ['2,' + col(k)]: 'hl' }));
      if ((x & H) > 0) {
        t.print(`${A[i]} is duplicate\n`);
        t.step(['if ((x & H) > 0)', 'printf("%c is duplicate'], `x & H = ${x & H} > 0: bit ${k} is **already on**, so '${A[i]}' is a **duplicate**.`, { H, i, x }, pic(i, x, { [i]: 'bad' }, { ...onBits(), ['1,' + col(k)]: 'bad', ['2,' + col(k)]: 'bad' }));
      } else {
        t.step('if ((x & H) > 0)', `x & H = 0: bit ${k} is off, '${A[i]}' is new.`, { H, i, x }, pic(i, x, { [i]: 'hl' }, { ...onBits(), ['2,' + col(k)]: 'hl', ['1,' + col(k)]: 'hl' }));
        H = x | H;
        t.step('H = x | H;', `H = x | H turns bit ${k} on: **H = ${H}**.`, { H, i, x }, pic(i, x, { [i]: 'ok' }, { ...onBits(), ['1,' + col(k)]: 'new' }));
      }
    }
  },
  tips: [
    'Time **O(n)**, space **O(1)**: one int is the whole hash table (26 letters ≤ 32 bits).',
    'Bits cannot count: a letter that appears 3 times is reported twice. Use an int array H[26] when you need counts.',
    '`&` and `|` are **bitwise** (single sign), not `&&` / `||`. Write `(x & H) > 0` with brackets: `>` binds tighter than `&`.',
  ],
});

VIS.add({
  id: 'string-permutations', sec: 7, order: 4, cat: 'Strings', title: 'Permutations by backtracking (used flags A[])',
  intro: '`perm(S, k)` fills position k of Res with every character that is not used yet, and calls itself for k + 1. When k reaches the end, Res is one permutation. Setting **A[i] = 0** after the call frees the character again: that undo is the **backtracking**.',
  file: 'perm1.c',
  head: '#include <stdio.h>\n',
  code: `
void perm(const char S[], int k) {
    static int A[10] = {0};      // used flags (static: shared by all calls)
    static char Res[10];
    if (S[k] == '\\0') {
        Res[k] = '\\0';
        printf("%s\\n", Res);
    } else {
        for (int i = 0; S[i] != '\\0'; i++) {
            if (A[i] == 0) {
                Res[k] = S[i];
                A[i] = 1;
                perm(S, k + 1);
                A[i] = 0;          // backtrack
            }
        }
    }
}`,
  main: (inp) => `
int main(void) {
    perm("${inp.s}", 0);
    return 0;
}`,
  input: { s: 'ABC' },
  fields: [{ name: 's', type: 'text', label: 'String (1–4 capital letters)', maxLen: 4, pattern: '^[A-Z]{1,4}$', hint: '1 to 4 capital letters (n! grows fast)' }],
  random() { return { s: strRandWord(1 + Math.floor(Math.random() * 3), 'ABCD') }; },
  trace({ s }, t) {
    const n = s.length, S = strCells(s), A = Array(n).fill(0), Res = Array(n + 1).fill(null);
    const frames = [];
    let count = 0;
    const pic = (k, i, cls = {}) => {
      const sc = { [n]: 'dim' }, ac = {};
      A.forEach((f, x) => { if (f) { sc[x] = 'mark'; ac[x] = 'mark'; } });
      if (i !== undefined && i < n) { sc[i] = sc[i] === 'mark' ? 'bad' : 'hl'; ac[i] = sc[i]; }
      return [
        t.array(S, { ptr: i !== undefined ? { i } : {}, cls: sc, title: 'S (purple = used)' }),
        t.array(A.slice(0, n), { cls: ac, title: 'A[] used flags' }),
        t.array(Res.map((c, x) => (x < k || (c === STR_NUL && x === k) ? c : null)), { ptr: { k }, cls: cls, title: `Res (permutations printed: ${count})` }),
        t.calls(frames.map((f) => `perm(S, ${f.k})${f.i !== undefined ? `  i = ${f.i}` : ''}`)),
      ];
    };
    const perm = (k) => {
      frames.push({ k });
      if (S[k] === STR_NUL) {
        Res[k] = STR_NUL;
        count++;
        const p = Res.slice(0, k).join('');
        t.print(p + '\n');
        const ok = {}; for (let x = 0; x < k; x++) ok[x] = 'ok';
        t.step(["if (S[k] == '\\0')", "Res[k] = '\\0';", 'printf("%s'], `k = ${k} = length: Res is full. Print **${p}** (permutation ${count}).`, { k }, pic(k, undefined, ok));
        frames.pop();
        return;
      }
      t.step("if (S[k] == '\\0')", `k = ${k}: S[${k}] is not \\0, so position ${k} of Res still needs a character. Try each one.`, { k }, pic(k));
      const f = frames[frames.length - 1];
      for (let i = 0; i < n; i++) {
        f.i = i;
        if (A[i] !== 0) {
          t.step('if (A[i] == 0)', `A[${i}] = 1: '${S[i]}' is already used in Res, skip it.`, { k, i }, pic(k, i));
          continue;
        }
        Res[k] = S[i]; A[i] = 1;
        t.step(['if (A[i] == 0)', 'Res[k] = S[i];', 'A[i] = 1;', 'perm(S, k + 1);'], `'${S[i]}' is free: Res[${k}] = '${S[i]}', mark it used, and go down: **perm(S, ${k + 1})**.`, { k, i }, pic(k + 1, i, { [k]: 'new' }));
        perm(k + 1);
        A[i] = 0;
        t.step('A[i] = 0;', `Back in perm(S, ${k}). **Backtrack**: A[${i}] = 0, '${S[i]}' is free again for the next choice.`, { k, i }, pic(k, i));
      }
      f.i = n;
      t.step("for (int i = 0; S[i] != '\\0'; i++)", `S[${n}] is \\0: all choices for position ${k} are tried. perm(S, ${k}) returns.`, { k, i: n }, pic(k));
      frames.pop();
    };
    perm(0);
  },
  tips: [
    'n distinct characters give **n!** permutations; printing each costs O(n), so time is **O(n · n!)**. The recursion depth is only n + 1.',
    'Forgetting `A[i] = 0` (the undo) is the classic bug: after the first leaf nothing is free any more and only one permutation is printed.',
    'With repeated letters ("AAB") this prints duplicates. LeetCode 46 = this; LeetCode 47 skips a letter already tried at the same level.',
  ],
});

VIS.add({
  id: 'lower-triangular', sec: 8, order: 1, cat: 'Matrices', title: 'Lower triangular matrix stored row by row',
  intro: 'Only the cells with **i ≥ j** are stored, in a 1D array of n(n+1)/2 ints. Row-major: rows 1 … i−1 come first (1 + 2 + … + (i−1) = i(i−1)/2 elements), then j−1 more in row i, so M[i][j] goes to index **i(i−1)/2 + j−1**.',
  file: 'main.c',
  head: `#include <stdio.h>
#include <stdlib.h>
#pragma GCC diagnostic ignored "-Wunused-parameter"

struct Matrix {
    int *A;
    int n;
};
`,
  code: `
/* row-major index of M[i][j], i >= j, 1-based */
int Index(struct Matrix *m, int i, int j) {
    return i * (i - 1) / 2 + j - 1;
}

void Set(struct Matrix *m, int i, int j, int x) {
    if (i >= j)
        m->A[Index(m, i, j)] = x;
}`,
  main: (inp) => {
    const n = inp.n, rows = [];
    for (let i = 1; i <= n; i++) rows.push('{' + Array.from({ length: n }, (_, j) => (i >= j + 1 ? 10 * i + j + 1 : 0)).join(', ') + '}');
    return `
int main(void) {
    struct Matrix m;
    m.n = ${n};
    m.A = (int *)malloc(m.n * (m.n + 1) / 2 * sizeof(int));
    int M[${n}][${n}] = {${rows.join(', ')}};
    for (int i = 1; i <= m.n; i++)
        for (int j = 1; j <= m.n; j++)
            Set(&m, i, j, M[i - 1][j - 1]);
    printf("Stored array: ");
    for (int k = 0; k < m.n * (m.n + 1) / 2; k++)
        printf("%d ", m.A[k]);
    printf("\\n");
    free(m.A);
    return 0;
}`;
  },
  input: { n: 4 },
  fields: [{ name: 'n', type: 'int', label: 'n (matrix is n × n; value of M[i][j] = 10·i + j)', min: 2, max: 5 }],
  random() { return { n: 2 + Math.floor(Math.random() * 4) }; },
  trace({ n }, t) {
    const size = n * (n + 1) / 2, A = Array(size).fill(null);
    const val = (i, j) => (i >= j ? 10 * i + j : 0);
    const pic = (ci, cj, idx, note = '') => {
      const ccls = {};
      for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
        if (i < j) ccls[`${i - 1},${j}`] = 'dim';
        else if (A[i * (i - 1) / 2 + j - 1] !== null) ccls[`${i - 1},${j}`] = 'ok';
      }
      if (ci) ccls[`${ci - 1},${cj}`] = ci >= cj ? (idx !== undefined ? 'new' : 'hl') : 'bad';
      const acls = {}; A.forEach((v, k) => { if (v !== null) acls[k] = 'ok'; });
      if (idx !== undefined) acls[idx] = 'new';
      const rows = Array.from({ length: n }, (_, r) => [`i=${r + 1}`, ...Array.from({ length: n }, (_, c) => val(r + 1, c + 1))]);
      return [
        t.table(['', ...Array.from({ length: n }, (_, c) => `j=${c + 1}`)], rows, { rowHead: true, ccls, title: `M (${n} × ${n}), grey = upper zeros, not stored` }),
        t.array(A, { ptr: idx !== undefined ? { index: idx } : {}, cls: acls, title: `m->A: n(n+1)/2 = ${size} ints instead of n² = ${n * n}`, note }),
      ];
    };
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const x = val(i, j);
        if (i < j) {
          t.step('if (i >= j)', `Set(${i}, ${j}, ${x}): i = ${i} < j = ${j}, **above the diagonal**. It is always 0, so nothing is stored.`, { i, j, x }, pic(i, j));
          continue;
        }
        t.step('if (i >= j)', `Set(${i}, ${j}, ${x}): i = ${i} ≥ j = ${j}, a lower-triangle cell: store it.`, { i, j, x }, pic(i, j));
        const before = i * (i - 1) / 2, idx = before + j - 1;
        A[idx] = x;
        t.step(['return i * (i - 1) / 2 + j - 1;', 'm->A[Index(m, i, j)] = x;'], `Index = ${i}·${i - 1}/2 + ${j}−1 = ${before} + ${j - 1} = **${idx}**: rows 1…${i - 1} hold ${before} element${before === 1 ? '' : 's'}, then ${j - 1} before it in row ${i}. A[${idx}] = ${x}.`, { i, j, x, index: idx }, pic(i, j, idx, `M[${i}][${j}] → ${i}(${i}−1)/2 + ${j}−1 = ${idx}`));
      }
    }
    t.print(`Stored array: ${A.join(' ')} \n`);
  },
  tips: [
    'Space: **n(n+1)/2** instead of n². For n = 1000 that saves about 500 000 ints. Get/Set are still **O(1)**.',
    'Row-major index i(i−1)/2 + j−1 does **not** need n. Column-major does: n(j−1) − (j−2)(j−1)/2 + (i−j) (the course PDF has a wrong + sign there).',
    'Upper triangular row-major is the mirror: use j(j−1)/2 + i−1 with column-major thinking, or work it out by counting the cells before (i, j).',
  ],
});

VIS.add({
  id: 'sparse-add', sec: 9, order: 1, cat: 'Sparse matrix', title: 'Add two sparse matrices (merge the triples)',
  intro: 'Each matrix keeps only its non-zero cells as (i, j, x) triples in row-major order. Adding them is a **merge**: i walks s1, j walks s2, k writes the sum. The triple that comes first (smaller row, then smaller column) is copied; when both point at the same cell, the values are added.',
  file: 'main.c',
  head: `#include <stdio.h>
#include <stdlib.h>

struct Element { int i, j, x; };
struct Sparse { int m, n, num; struct Element *ele; };
`,
  code: `
struct Sparse *add(struct Sparse *s1, struct Sparse *s2) {
    if (s1->m != s2->m || s1->n != s2->n)
        return NULL;                       // cannot add
    struct Sparse *sum = (struct Sparse *)malloc(sizeof(struct Sparse));
    sum->ele = (struct Element *)malloc((s1->num + s2->num) * sizeof(struct Element));
    int i = 0, j = 0, k = 0;
    while (i < s1->num && j < s2->num) {
        if (s1->ele[i].i < s2->ele[j].i)
            sum->ele[k++] = s1->ele[i++];
        else if (s1->ele[i].i > s2->ele[j].i)
            sum->ele[k++] = s2->ele[j++];
        else {                                  // same row
            if (s1->ele[i].j < s2->ele[j].j)
                sum->ele[k++] = s1->ele[i++];
            else if (s1->ele[i].j > s2->ele[j].j)
                sum->ele[k++] = s2->ele[j++];
            else {                              // same cell
                sum->ele[k] = s1->ele[i];
                sum->ele[k++].x = s1->ele[i++].x + s2->ele[j++].x;
            }
        }
    }
    for (; i < s1->num; i++) sum->ele[k++] = s1->ele[i];
    for (; j < s2->num; j++) sum->ele[k++] = s2->ele[j];
    sum->m = s1->m;
    sum->n = s1->n;
    sum->num = k;
    return sum;
}`,
  main: (inp) => {
    const tri = (a) => { const r = []; for (let p = 0; p < a.length; p += 3) r.push(`{${a[p]}, ${a[p + 1]}, ${a[p + 2]}}`); return r.join(', '); };
    return `
int main(void) {
    struct Element e1[] = {${tri(inp.A)}};
    struct Element e2[] = {${tri(inp.B)}};
    struct Sparse s1 = {${inp.m}, ${inp.n}, ${inp.A.length / 3}, e1};
    struct Sparse s2 = {${inp.m}, ${inp.n}, ${inp.B.length / 3}, e2};
    struct Sparse *s3 = add(&s1, &s2);
    if (s3 == NULL) { printf("Dimensions differ\\n"); return 1; }
    printf("Sum (%d non-zero):", s3->num);
    for (int k = 0; k < s3->num; k++)
        printf(" (%d,%d)=%d", s3->ele[k].i, s3->ele[k].j, s3->ele[k].x);
    printf("\\n");
    free(s3->ele);
    free(s3);
    return 0;
}`;
  },
  input: { m: 5, n: 6, A: [1, 4, 6, 2, 2, 7, 3, 3, 2, 4, 1, 4, 5, 5, 5], B: [1, 6, 8, 2, 2, 3, 3, 3, 6, 3, 5, 4, 4, 1, 5, 5, 2, 9] },
  fields: [
    { name: 'm', type: 'int', label: 'rows m', min: 1, max: 9 },
    { name: 'n', type: 'int', label: 'columns n', min: 1, max: 9 },
    { name: 'A', type: 'array', label: 's1 triples: i j x i j x … (row-major)', maxLen: 18, min: -99, max: 99 },
    { name: 'B', type: 'array', label: 's2 triples: i j x i j x … (row-major)', maxLen: 18, min: -99, max: 99 },
  ],
  validate({ m, n, A, B }) {
    for (const [name, a] of [['s1', A], ['s2', B]]) {
      if (a.length % 3) return `${name}: give whole triples (i j x), the count must be a multiple of 3.`;
      let last = 0;
      for (let p = 0; p < a.length; p += 3) {
        const [i, j, x] = [a[p], a[p + 1], a[p + 2]];
        if (i < 1 || i > m || j < 1 || j > n) return `${name}: (${i},${j}) is outside the ${m} × ${n} matrix.`;
        if (x === 0) return `${name}: a sparse matrix stores only non-zero values.`;
        const pos = (i - 1) * n + j;
        if (pos <= last) return `${name}: triples must be in row-major order (by row, then column) with no repeated cell.`;
        last = pos;
      }
    }
    return '';
  },
  random() {
    const m = 2 + Math.floor(Math.random() * 4), n = 2 + Math.floor(Math.random() * 4);
    const cells = Array.from({ length: m * n }, (_, p) => p);
    const pick = (c, base) => {
      const set = new Set(base.filter(() => Math.random() < 0.5));
      while (set.size < c) set.add(cells[Math.floor(Math.random() * cells.length)]);
      return [...set].sort((a, b) => a - b).flatMap((p) => [Math.floor(p / n) + 1, (p % n) + 1, 1 + Math.floor(Math.random() * 9)]);
    };
    const ca = 1 + Math.floor(Math.random() * Math.min(6, m * n));
    const A = pick(ca, []);
    const posA = []; for (let p = 0; p < A.length; p += 3) posA.push((A[p] - 1) * n + A[p + 1] - 1);
    const B = pick(1 + Math.floor(Math.random() * Math.min(6, m * n)), posA.slice(0, 6));
    return { m, n, A, B: B.slice(0, 18) };
  },
  trace({ m, n, A, B }, t) {
    const tri = (a) => { const r = []; for (let p = 0; p < a.length; p += 3) r.push({ i: a[p], j: a[p + 1], x: a[p + 2] }); return r; };
    const s1 = tri(A), s2 = tri(B), C = [];
    let i = 0, j = 0, k = 0;
    const tab = (rows, cur, title, extra = {}) => {
      const rcls = {};
      rows.forEach((_, r) => { if (cur !== null && r < cur) rcls[r] = 'dim'; });
      if (cur !== null && cur < rows.length) rcls[cur] = 'hl';
      Object.assign(rcls, extra);
      return t.table(['', 'i', 'j', 'x'], rows.map((e, r) => [r, e.i, e.j, e.x]), { rowHead: true, rcls, title });
    };
    const pic = (c1 = {}, c2 = {}, newRow) => {
      const cc = {}; C.forEach((_, r) => { cc[r] = 'ok'; }); if (newRow !== undefined) cc[newRow] = 'new';
      return [
        tab(s1, i, `s1->ele (${m} × ${n}, num = ${s1.length}), i = ${i}`, c1),
        tab(s2, j, `s2->ele (${m} × ${n}, num = ${s2.length}), j = ${j}`, c2),
        tab(C, null, `sum->ele (room for ${s1.length} + ${s2.length} = ${s1.length + s2.length}), k = ${k}`, cc),
      ];
    };
    const vars = () => ({ i, j, k });
    const P = (e) => `(${e.i},${e.j})`;
    t.step('if (s1->m != s2->m', `Both are ${m} × ${n}: same size, so they can be added.`, vars(), pic());
    t.step(['struct Sparse *sum', 'sum->ele = (struct Element *)malloc', 'int i = 0, j = 0, k = 0;'], `Make room for ${s1.length} + ${s2.length} = **${s1.length + s2.length}** triples (the worst case: no common cell). i = j = k = 0.`, vars(), pic());
    const copy = (from1, line) => {
      const e = from1 ? s1[i] : s2[j];
      C.push({ ...e });
      if (from1) i++; else j++;
      k++;
      t.step(line, `Copy ${from1 ? 's1' : 's2'}'s **${P(e)} = ${e.x}** into sum[${k - 1}]; ${from1 ? 'i' : 'j'}++, k++.`, vars(), pic({}, {}, k - 1));
    };
    for (;;) {
      if (!(i < s1.length && j < s2.length)) {
        t.step('while (i < s1->num && j < s2->num)', i >= s1.length ? `i = ${i} = s1->num: **s1 is finished**.` : `j = ${j} = s2->num: **s2 is finished**.`, vars(), pic());
        break;
      }
      const a = s1[i], b = s2[j];
      t.step('while (i < s1->num && j < s2->num)', `Compare s1[${i}] = ${P(a)} with s2[${j}] = ${P(b)}.`, vars(), pic());
      if (a.i < b.i) {
        t.step('if (s1->ele[i].i < s2->ele[j].i)', `Row ${a.i} < row ${b.i}: s1's triple comes first.`, vars(), pic());
        copy(true, 'sum->ele[k++] = s1->ele[i++];@1');
      } else if (a.i > b.i) {
        t.step(['if (s1->ele[i].i < s2->ele[j].i)', 'else if (s1->ele[i].i > s2->ele[j].i)'], `Row ${a.i} > row ${b.i}: s2's triple comes first.`, vars(), pic());
        copy(false, 'sum->ele[k++] = s2->ele[j++];@1');
      } else {
        t.step(['if (s1->ele[i].i < s2->ele[j].i)', 'else if (s1->ele[i].i > s2->ele[j].i)', '// same row'], `Same row ${a.i}: compare the columns.`, vars(), pic());
        if (a.j < b.j) {
          t.step('if (s1->ele[i].j < s2->ele[j].j)', `Column ${a.j} < column ${b.j}: s1's triple comes first.`, vars(), pic());
          copy(true, 'sum->ele[k++] = s1->ele[i++];@2');
        } else if (a.j > b.j) {
          t.step(['if (s1->ele[i].j < s2->ele[j].j)', 'else if (s1->ele[i].j > s2->ele[j].j)'], `Column ${a.j} > column ${b.j}: s2's triple comes first.`, vars(), pic());
          copy(false, 'sum->ele[k++] = s2->ele[j++];@2');
        } else {
          const e = { ...a, x: a.x + b.x };
          C.push(e);
          i++; j++; k++;
          t.step(['// same cell', 'sum->ele[k] = s1->ele[i];', 'sum->ele[k++].x'], `**Same cell** ${P(a)}: add the values ${a.x} + ${b.x} = **${e.x}** into sum[${k - 1}]; i++, j++, k++.`, vars(), pic({ [i - 1]: 'mark' }, { [j - 1]: 'mark' }, k - 1));
        }
      }
    }
    if (i < s1.length) while (i < s1.length) copy(true, 'for (; i < s1->num; i++)');
    if (j < s2.length) while (j < s2.length) copy(false, 'for (; j < s2->num; j++)');
    t.step(['sum->m = s1->m;', 'sum->n = s1->n;', 'sum->num = k;', 'return sum;'], `The sum is ${m} × ${n} with **num = k = ${k}** non-zero cells (not ${s1.length} + ${s2.length}: common cells were merged).`, vars(), pic());
    t.print(`Sum (${k} non-zero):${C.map((e) => ` ${P(e)}=${e.x}`).join('')}\n`);
  },
  tips: [
    'Time **O(num1 + num2)**: every triple is looked at once, zeros are never touched. Dense addition costs O(m · n).',
    'Set `sum->num = k`, not num1 + num2: common cells become one triple. The two "copy the rest" loops are easy to forget.',
    'If two values cancel (5 + (−5)), this simple code still stores a 0. A careful version writes only when the sum ≠ 0. Same merge as polynomial addition and merging sorted arrays.',
  ],
});
