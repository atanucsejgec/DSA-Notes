/* 🎬 Visual lessons: arrays and searching (section 6). Format: see assets/visual-core.js */

VIS.add({
  id: 'binary-search', sec: 6, order: 2, cat: 'Array ADT', title: 'Binary search (loop)',
  intro: 'Binary search works only on a **sorted** array. Each step looks at the middle element and throws away the half that cannot hold the key, so it needs at most about log₂ n + 1 comparisons.',
  file: 'binsearch.c',
  code: `
int BinarySearch(int A[], int n, int key) {
    int l = 0, h = n - 1, mid;
    while (l <= h) {
        mid = (l + h) / 2;
        if (key == A[mid])
            return mid;
        else if (key < A[mid])
            h = mid - 1;
        else
            l = mid + 1;
    }
    return -1;
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    printf("index of ${inp.key}: %d\\n", BinarySearch(A, n, ${inp.key}));
    return 0;
}`,
  input: { A: [4, 8, 10, 15, 18, 21, 24, 27, 29, 33, 34, 37, 39, 41, 43], key: 18 },
  fields: [
    { name: 'A', type: 'array', label: 'Sorted array', sorted: true, maxLen: 16 },
    { name: 'key', type: 'int', label: 'Key' },
  ],
  random() {
    const s = new Set(); const n = 8 + Math.floor(Math.random() * 8);
    while (s.size < n) s.add(1 + Math.floor(Math.random() * 60));
    const A = [...s].sort((a, b) => a - b);
    return { A, key: Math.random() < 0.75 ? A[Math.floor(Math.random() * n)] : 1 + Math.floor(Math.random() * 60) };
  },
  trace({ A, key }, t) {
    const n = A.length;
    let l = 0, h = n - 1, mid, cmp = 0;
    const pic = (o = {}) => {
      const cls = {};
      A.forEach((x, i) => { if (i < l || i > h) cls[i] = 'dim'; });
      Object.assign(cls, o.cls || {});
      return [t.array(A, { ptr: { l, h, ...(mid !== undefined ? { mid } : {}) }, cls, title: `A (n = ${n}), key = ${key}` })];
    };
    t.step('int l = 0', `Search the whole array: **l = 0**, **h = n − 1 = ${h}**.`, { key, l, h }, pic());
    while (true) {
      t.step('while (l <= h)', l <= h ? `l = ${l} ≤ h = ${h}: there is still something to search.` : `l = ${l} > h = ${h}: nothing left to search.`, { key, l, h, mid: mid ?? '?' }, pic());
      if (!(l <= h)) break;
      mid = Math.floor((l + h) / 2);
      t.step('mid = (l + h) / 2', `mid = (${l} + ${h}) / 2 = **${mid}** (integer division drops the .5).`, { key, l, h, mid }, pic({ cls: { [mid]: 'hl' } }));
      cmp++;
      if (key === A[mid]) {
        t.step('if (key == A[mid])', `Comparison ${cmp}: A[${mid}] = ${A[mid]} **equals** the key.`, { key, l, h, mid }, pic({ cls: { [mid]: 'ok' } }));
        t.step('return mid;', `Found after **${cmp}** comparison${cmp > 1 ? 's' : ''}: return ${mid}.`, { key, l, h, mid }, pic({ cls: { [mid]: 'ok' } }));
        t.print(`index of ${key}: ${mid}\n`);
        return;
      }
      t.step('if (key == A[mid])', `Comparison ${cmp}: A[${mid}] = ${A[mid]} is not the key.`, { key, l, h, mid }, pic({ cls: { [mid]: 'hl' } }));
      if (key < A[mid]) {
        t.step('else if (key < A[mid])', `${key} < ${A[mid]}: the key can only be on the **left** of mid.`, { key, l, h, mid }, pic({ cls: { [mid]: 'hl' } }));
        h = mid - 1;
        t.step('h = mid - 1;', `Move h to mid − 1 = **${h}**. The right half is gone.`, { key, l, h, mid }, pic());
      } else {
        t.step('else if (key < A[mid])', `${key} > ${A[mid]}: the key can only be on the **right** of mid.`, { key, l, h, mid }, pic({ cls: { [mid]: 'hl' } }));
        l = mid + 1;
        t.step('l = mid + 1;', `Move l to mid + 1 = **${l}**. The left half is gone.`, { key, l, h, mid }, pic());
      }
    }
    t.step('return -1;', `Not found after **${cmp}** comparisons: return −1.`, { key, l, h, mid: mid ?? '?' }, pic());
    t.print(`index of ${key}: -1\n`);
  },
  tips: [
    'Precondition: the array must be **sorted**. On an unsorted array binary search gives wrong answers, not an error.',
    'Time: best O(1), worst and average **O(log n)**. 15 elements need at most 4 comparisons (log₂ 16 = 4).',
    'Interview version: `mid = l + (h - l) / 2` avoids `int` overflow when l + h is bigger than INT_MAX.',
  ],
});

const ARR_HEAD = `#include <stdio.h>
#include <stdlib.h>

struct Array { int A[12]; int size; int length; };

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\\n");
}
`;
const arrRand = (n, lo, hi) => Array.from({ length: n }, () => lo + Math.floor(Math.random() * (hi - lo + 1)));
const arrSortedDistinct = (n, lo, hi) => {
  const s = new Set();
  while (s.size < n) s.add(lo + Math.floor(Math.random() * (hi - lo + 1)));
  return [...s].sort((a, b) => a - b);
};

VIS.add({
  id: 'array-reverse', sec: 6, order: 3, cat: 'Array ADT', title: 'Reverse an array in place (i and j swap)',
  intro: 'Put **i** on the first element and **j** on the last one, swap them, then move both towards the middle. When they meet, every element is in its mirror place. No extra array is needed.',
  file: 'reverse.c',
  head: ARR_HEAD,
  code: `
void Reverse2(struct Array *arr) {
    for (int i = 0, j = arr->length - 1; i < j; i++, j--) {
        int t = arr->A[i]; arr->A[i] = arr->A[j]; arr->A[j] = t;
    }
}`,
  main: (inp) => `
int main(void) {
    struct Array arr = {{${inp.A.join(', ')}}, 12, ${inp.A.length}};
    Reverse2(&arr);
    printf("Reversed: ");
    Display(arr);
    return 0;
}`,
  input: { A: [8, 3, 9, 15, 6, 10, 7] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 12 }],
  random() { return { A: arrRand(1 + Math.floor(Math.random() * 10), 1, 50) }; },
  trace({ A }, t) {
    const n = A.length, keys = A.map((_, k) => 'e' + k);
    const pic = (i, j, cls = {}) => {
      const c = {};
      for (let k = 0; k < n; k++) if (k < i || k > j) c[k] = 'ok';
      Object.assign(c, cls);
      return [t.array(A, { keys, ptr: i < n ? { i, j } : {}, cls: c, title: `arr->A, length = ${n}` })];
    };
    let i = 0, j = n - 1, swaps = 0;
    t.step('for (int i = 0', `Start with **i = 0** (first) and **j = length − 1 = ${j}** (last).`, { i, j }, pic(i, j));
    while (true) {
      if (i < j) {
        t.step('for (int i = 0', `i = ${i} < j = ${j}: there is still a pair to swap.`, { i, j }, pic(i, j, { [i]: 'hl', [j]: 'hl' }));
      } else {
        t.step('for (int i = 0', i === j ? `i = j = ${i}: the middle element stays where it is. Stop.` : `i = ${i} > j = ${j}: the indexes have crossed. Stop.`, { i, j }, pic(i, j, i === j ? { [i]: 'ok' } : {}));
        break;
      }
      const a = A[i], b = A[j];
      [A[i], A[j]] = [A[j], A[i]];
      [keys[i], keys[j]] = [keys[j], keys[i]];
      swaps++;
      t.step('int t = arr->A[i];', `Swap A[${i}] and A[${j}] using t: **${a}** goes to index ${j}, **${b}** goes to index ${i}.`, { i, j, t: a }, pic(i, j, { [i]: 'ok', [j]: 'ok' }));
      i++; j--;
      t.step('for (int i = 0', `i++ and j--: both move one step towards the middle (i = ${i}, j = ${j}).`, { i, j, t: a }, pic(i, j));
    }
    t.step('void Reverse2', `Done with **${swaps}** swap${swaps === 1 ? '' : 's'} (that is ⌊n/2⌋ = ⌊${n}/2⌋).`, {}, pic(n, -1));
    t.print('Reversed: ' + A.join(' ') + ' \n');
  },
  tips: [
    'Time **O(n)** (n/2 swaps), extra space **O(1)**. Method 1 (copy into B backwards, then copy back) is also O(n) but needs O(n) space.',
    'The loop condition is `i < j`, not `i <= j`: when i == j the middle element swaps with itself, which is useless.',
    'Reversing parts is the trick behind rotate by k in O(n): reverse(0,k−1), reverse(k,n−1), reverse(0,n−1) (LeetCode 189).',
  ],
});

VIS.add({
  id: 'array-insert-sorted', sec: 6, order: 4, cat: 'Array ADT', title: 'Insert into a sorted array (shift right)',
  intro: 'To keep the array sorted, start at the **last** element and move every element that is bigger than x one place to the right. The first element that is not bigger stops the loop, and x goes just after it.',
  file: 'sorted.c',
  head: ARR_HEAD,
  code: `
void InsertSort(struct Array *arr, int x) {
    if (arr->length == arr->size) return;
    int i = arr->length - 1;
    while (i >= 0 && arr->A[i] > x) {
        arr->A[i + 1] = arr->A[i];
        i--;
    }
    arr->A[i + 1] = x;
    arr->length++;
}`,
  main: (inp) => `
int main(void) {
    struct Array s = {{${inp.A.join(', ')}}, 12, ${inp.A.length}};
    InsertSort(&s, ${inp.x});
    printf("insert ${inp.x} : ");
    Display(s);
    return 0;
}`,
  input: { A: [4, 8, 13, 16, 20, 25, 28, 33], x: 18 },
  fields: [
    { name: 'A', type: 'array', label: 'Sorted array', sorted: true, maxLen: 11 },
    { name: 'x', type: 'int', label: 'x (value to insert)' },
  ],
  random() {
    const A = arrRand(1 + Math.floor(Math.random() * 9), 1, 60).sort((a, b) => a - b);
    const r = Math.random();
    return { A, x: r < 0.15 ? 0 : r < 0.3 ? 70 : 1 + Math.floor(Math.random() * 60) };
  },
  trace({ A, x }, t) {
    let len = A.length;
    const size = 12, B = [...A, null];
    const pic = (i, cls = {}) => [t.array(B, { ptr: i >= -1 ? { i, 'i+1': i + 1 } : {}, cls, title: `arr->A (size ${size}, length ${len}), x = ${x}` })];
    t.step('if (arr->length == arr->size) return;', `length = ${len}, size = ${size}: there is a free place, so we can insert.`, { x, length: len }, pic(-9));
    let i = len - 1;
    t.step('int i = arr->length - 1;', `Start at the last element: **i = ${i}**.`, { x, i }, pic(i, { [i]: 'hl' }));
    while (true) {
      if (i >= 0 && B[i] > x) {
        t.step('while (i >= 0', `A[${i}] = ${B[i]} > ${x}: it must move one place **right** to make room.`, { x, i }, pic(i, { [i]: 'bad' }));
        B[i + 1] = B[i];
        t.step('arr->A[i + 1] = arr->A[i];', `Copy ${B[i]} into A[${i + 1}]. (A[${i}] still holds it, it will be overwritten later.)`, { x, i }, pic(i, { [i + 1]: 'new' }));
        i--;
        t.step('i--;', `i = ${i}: look at the next element to the left.`, { x, i }, pic(i, i >= 0 ? { [i]: 'hl' } : {}));
      } else {
        t.step('while (i >= 0', i < 0 ? `i = −1: we passed the start. Every element was bigger than ${x}.` : `A[${i}] = ${B[i]} ≤ ${x}: stop. x belongs **right after** index ${i}.`, { x, i }, pic(i, i >= 0 ? { [i]: 'ok' } : {}));
        break;
      }
    }
    B[i + 1] = x;
    t.step('arr->A[i + 1] = x;', `Put **${x}** at index i + 1 = ${i + 1}.`, { x, i }, pic(i, { [i + 1]: 'new' }));
    len++;
    const done = {}; B.forEach((_, k) => { done[k] = 'ok'; });
    t.step('arr->length++;', `length = ${len}. The array is still **sorted**.`, { x, i, length: len }, pic(-9, done));
    t.print(`insert ${x} : ${B.join(' ')} \n`);
  },
  tips: [
    'Time: best **O(1)** (x is the biggest), worst **O(n)** (x is the smallest: every element shifts). No search is needed first: shifting and comparing happen in the same loop.',
    'This is exactly the inner loop of **insertion sort** (section 19).',
    'Order matters: test `i >= 0` before `A[i] > x`, so A[−1] is never read (&& stops early).',
  ],
});

VIS.add({
  id: 'array-negatives-left', sec: 6, order: 5, cat: 'Array ADT', title: 'Negatives on the left (i and j)',
  intro: '**i** walks from the left and stops at the first positive number, **j** walks from the right and stops at the first negative. Both are in the wrong side, so swap them. Repeat until i and j cross. Order inside each side is not kept.',
  file: 'sorted.c',
  head: ARR_HEAD,
  code: `
void Rearrange(struct Array *arr) {          // negatives on the left
    int i = 0, j = arr->length - 1;
    while (i < j) {
        while (arr->A[i] < 0) i++;
        while (arr->A[j] >= 0) j--;
        if (i < j) { int t = arr->A[i]; arr->A[i] = arr->A[j]; arr->A[j] = t; }
    }
}`,
  main: (inp) => `
int main(void) {
    struct Array m = {{${inp.A.join(', ')}}, 12, ${inp.A.length}};
    Rearrange(&m);
    printf("rearranged: ");
    Display(m);
    return 0;
}`,
  input: { A: [-6, 3, -8, 10, 5, -7, -9, 12, -4, 2] },
  fields: [{ name: 'A', type: 'array', label: 'Array (negatives and positives)', maxLen: 12 }],
  validate({ A }) {
    if (!A.some((x) => x < 0) || !A.some((x) => x >= 0)) return 'Give at least one negative and one non-negative number (the course code runs past the array otherwise).';
    return '';
  },
  random() {
    for (;;) {
      const A = arrRand(2 + Math.floor(Math.random() * 9), -20, 20);
      if (A.some((x) => x < 0) && A.some((x) => x >= 0)) return { A };
    }
  },
  trace({ A }, t) {
    const n = A.length, keys = A.map((_, k) => 'e' + k);
    const pic = (i, j, cls = {}) => {
      const c = {};
      for (let k = 0; k < n; k++) { if (k < i && A[k] < 0) c[k] = 'ok'; if (k > j && A[k] >= 0) c[k] = 'ok'; }
      Object.assign(c, cls);
      return [t.array(A, { keys, ptr: { i, j }, cls: c, title: `arr->A (green = already on the correct side)` })];
    };
    let i = 0, j = n - 1;
    t.step('int i = 0, j = arr->length - 1;', `**i = 0** looks for positives from the left, **j = ${j}** looks for negatives from the right.`, { i, j }, pic(i, j));
    for (;;) {
      if (!(i < j)) {
        t.step('while (i < j)', `i = ${i}, j = ${j}: i is not < j, the two sides are separated. Stop.`, { i, j }, pic(i, j));
        break;
      }
      t.step('while (i < j)', `i = ${i} < j = ${j}: continue.`, { i, j }, pic(i, j));
      const i0 = i;
      while (A[i] < 0) i++;
      t.step('while (arr->A[i] < 0) i++;', i === i0 ? `A[${i}] = ${A[i]} is not negative: i stays at **${i}**.` : `Skip the negatives A[${i0}..${i - 1}] (already on the left). i stops at **${i}**: A[${i}] = ${A[i]} ≥ 0.`, { i, j }, pic(i, j, { [i]: 'bad' }));
      const j0 = j;
      while (A[j] >= 0) j--;
      t.step('while (arr->A[j] >= 0) j--;', j === j0 ? `A[${j}] = ${A[j]} is negative: j stays at **${j}**.` : `Skip the non-negatives A[${j + 1}..${j0}]. j stops at **${j}**: A[${j}] = ${A[j]} < 0.`, { i, j }, pic(i, j, { [i]: 'bad', [j]: 'bad' }));
      if (i < j) {
        const a = A[i], b = A[j];
        [A[i], A[j]] = [A[j], A[i]];
        [keys[i], keys[j]] = [keys[j], keys[i]];
        t.step('if (i < j) {', `i = ${i} < j = ${j}: swap **${a}** and **${b}**, now ${b} is on the left and ${a} on the right.`, { i, j, t: a }, pic(i, j, { [i]: 'hl', [j]: 'hl' }));
      } else {
        t.step('if (i < j) {', `i = ${i} > j = ${j}: they crossed, so no swap.`, { i, j }, pic(i, j));
      }
    }
    t.print('rearranged: ' + A.join(' ') + ' \n');
  },
  tips: [
    'One pass: **O(n)** time, **O(1)** space. It is the same idea as the **partition** step of quick sort (pivot 0).',
    'Course code bug: if the array is all negative or all positive, the inner `while` loops run **past the ends**. Safe version: `while (i < j && A[i] < 0)`.',
    'Not stable: the order of the negatives among themselves changes. Keeping the order needs O(n) extra space or O(n²) time.',
  ],
});

VIS.add({
  id: 'array-merge', sec: 6, order: 6, cat: 'Array ADT', title: 'Merge two sorted arrays (i, j, k)',
  intro: '**i** walks the first array, **j** the second, **k** writes into the result. Each time, copy the smaller of A[i] and B[j] and move that index. When one array ends, copy what is left of the other.',
  file: 'merge.c',
  head: ARR_HEAD.replace('A[12]', 'A[10]'),
  code: `
struct Array *Merge(struct Array *arr1, struct Array *arr2) {
    int i = 0, j = 0, k = 0;
    struct Array *arr3 = (struct Array *)malloc(sizeof(struct Array));
    while (i < arr1->length && j < arr2->length) {
        if (arr1->A[i] < arr2->A[j]) arr3->A[k++] = arr1->A[i++];
        else arr3->A[k++] = arr2->A[j++];
    }
    for (; i < arr1->length; i++) arr3->A[k++] = arr1->A[i];
    for (; j < arr2->length; j++) arr3->A[k++] = arr2->A[j];
    arr3->length = arr1->length + arr2->length;
    arr3->size = 10;
    return arr3;
}`,
  main: (inp) => `
int main(void) {
    struct Array arr1 = {{${inp.A.join(', ')}}, 10, ${inp.A.length}};
    struct Array arr2 = {{${inp.B.join(', ')}}, 10, ${inp.B.length}};
    struct Array *arr3 = Merge(&arr1, &arr2);
    Display(*arr3);
    free(arr3);
    return 0;
}`,
  input: { A: [2, 9, 21, 28, 35], B: [2, 3, 16, 18, 28] },
  fields: [
    { name: 'A', type: 'array', label: 'arr1 (sorted)', sorted: true, maxLen: 5 },
    { name: 'B', type: 'array', label: 'arr2 (sorted)', sorted: true, maxLen: 5 },
  ],
  random() {
    const mk = () => arrRand(1 + Math.floor(Math.random() * 5), 1, 40).sort((a, b) => a - b);
    return { A: mk(), B: mk() };
  },
  trace({ A, B }, t) {
    const m = A.length, n = B.length, C = Array(m + n).fill(null);
    let i = 0, j = 0, k = 0;
    const pic = (ca = {}, cb = {}, cc = {}) => {
      const da = {}, db = {}, dc = {};
      for (let x = 0; x < i; x++) da[x] = 'dim';
      for (let x = 0; x < j; x++) db[x] = 'dim';
      for (let x = 0; x < k; x++) dc[x] = 'ok';
      return [
        t.array(A, { ptr: { i }, cls: { ...da, ...ca }, title: 'arr1->A' }),
        t.array(B, { ptr: { j }, cls: { ...db, ...cb }, title: 'arr2->A' }),
        t.array(C, { ptr: { k }, cls: { ...dc, ...cc }, title: `arr3->A (length ${m} + ${n} = ${m + n})` }),
      ];
    };
    t.step(['int i = 0, j = 0, k = 0;', 'struct Array *arr3'], `i, j, k start at 0. arr3 is a new array in the heap (malloc).`, { i, j, k }, pic());
    for (;;) {
      if (!(i < m && j < n)) {
        t.step('while (i < arr1->length', i >= m ? `i = ${i} = arr1->length: **arr1 is finished**.` : `j = ${j} = arr2->length: **arr2 is finished**.`, { i, j, k }, pic());
        break;
      }
      t.step('while (i < arr1->length', `Both arrays still have elements (i = ${i}, j = ${j}).`, { i, j, k }, pic({ [i]: 'hl' }, { [j]: 'hl' }));
      if (A[i] < B[j]) {
        C[k] = A[i];
        t.step('if (arr1->A[i] < arr2->A[j])', `${A[i]} < ${B[j]}: copy **${A[i]}** from arr1 into arr3[${k}], then i++ and k++.`, { i: i + 1, j, k: k + 1 }, (k++, i++, pic({}, {}, { [k - 1]: 'new' })));
      } else {
        C[k] = B[j];
        t.step('else arr3', `${A[i]} ≥ ${B[j]}: copy **${B[j]}** from arr2 into arr3[${k}], then j++ and k++.`, { i, j: j + 1, k: k + 1 }, (k++, j++, pic({}, {}, { [k - 1]: 'new' })));
      }
    }
    if (i < m) {
      for (; i < m; ) {
        C[k] = A[i];
        t.step('for (; i < arr1->length; i++)', `Copy the rest of arr1: **${A[i]}** into arr3[${k}].`, { i: i + 1, j, k: k + 1 }, (k++, i++, pic({}, {}, { [k - 1]: 'new' })));
      }
    } else {
      t.step('for (; i < arr1->length; i++)', `i = ${i}: nothing left in arr1.`, { i, j, k }, pic());
    }
    if (j < n) {
      for (; j < n; ) {
        C[k] = B[j];
        t.step('for (; j < arr2->length; j++)', `Copy the rest of arr2: **${B[j]}** into arr3[${k}].`, { i, j: j + 1, k: k + 1 }, (k++, j++, pic({}, {}, { [k - 1]: 'new' })));
      }
    } else {
      t.step('for (; j < arr2->length; j++)', `j = ${j}: nothing left in arr2.`, { i, j, k }, pic());
    }
    t.step(['arr3->length = arr1->length + arr2->length;', 'arr3->size = 10;', 'return arr3;'], `length = ${m} + ${n} = **${m + n}**. Return the merged, sorted array.`, { i, j, k }, pic());
    t.print(C.join(' ') + ' \n');
  },
  tips: [
    'Time **Θ(m + n)**: every element is copied exactly once. Extra space O(m + n) for the result.',
    'Equal values: `<` takes from arr2 first, `<=` would take from arr1 first (that version keeps merge sort **stable**).',
    'This merge is the heart of **merge sort** (section 19) and of sparse matrix / polynomial addition. LeetCode 88 (Merge Sorted Array).',
  ],
});

VIS.add({
  id: 'array-missing', sec: 6, order: 7, cat: 'Array ADT', title: 'Missing elements in a sorted array (index difference)',
  intro: 'In a sorted array with no gaps, **c[i] − i** is the same for every i. When the difference grows, numbers are missing. The missing numbers are **i + diff** for every diff below the new difference.',
  file: 'missing.c',
  code: `
void Missing(int c[], int n) {
    int diff = c[0] - 0;
    printf("Multiple missing:");
    for (int i = 0; i < n; i++)
        if (c[i] - i != diff) {
            while (diff < c[i] - i) { printf(" %d", i + diff); diff++; }
        }
    printf("\\n");
}`,
  main: (inp) => `
int main(void) {
    int c[] = {${inp.c.join(', ')}};
    Missing(c, ${inp.c.length});
    return 0;
}`,
  input: { c: [6, 7, 8, 9, 11, 12, 15, 16, 17, 18, 19] },
  fields: [{ name: 'c', type: 'array', label: 'Sorted array (no repeats)', sorted: true, distinct: true, maxLen: 12, min: 0 }],
  validate({ c }) { return c[c.length - 1] - c[0] - (c.length - 1) > 10 ? 'At most 10 missing numbers, please (keep the gaps small).' : ''; },
  random() {
    const n = 4 + Math.floor(Math.random() * 7), s = 1 + Math.floor(Math.random() * 10);
    const c = [s];
    while (c.length < n) c.push(c[c.length - 1] + (Math.random() < 0.7 ? 1 : 2 + Math.floor(Math.random() * 2)));
    return { c };
  },
  trace({ c }, t) {
    const n = c.length, D = c.map((x, i) => x - i);
    let diff = c[0], out = '';
    const pic = (i, cls = {}) => [
      t.array(c, { ptr: i !== undefined ? { i } : {}, cls, title: 'c' }),
      t.array(D, { ptr: i !== undefined ? { i } : {}, cls, title: `c[i] − i  (diff = ${diff})` }),
    ];
    t.step('int diff = c[0] - 0;', `diff = c[0] − 0 = **${diff}**. Without gaps, c[i] − i would stay ${diff} everywhere.`, { diff }, pic());
    t.print('Multiple missing:');
    t.step('printf("Multiple missing:");', 'Print the label first.', { diff }, pic());
    for (let i = 0; i < n; i++) {
      if (D[i] === diff) {
        t.step('if (c[i] - i != diff)', `c[${i}] − ${i} = ${c[i]} − ${i} = ${D[i]} = diff: nothing missing before ${c[i]}.`, { diff, i }, pic(i, { [i]: 'ok' }));
        continue;
      }
      t.step('if (c[i] - i != diff)', `c[${i}] − ${i} = ${c[i]} − ${i} = **${D[i]}** ≠ diff ${diff}: the difference jumped, so **${D[i] - diff}** number${D[i] - diff > 1 ? 's are' : ' is'} missing.`, { diff, i }, pic(i, { [i]: 'bad' }));
      while (diff < D[i]) {
        out += ' ' + (i + diff);
        t.print(' ' + (i + diff));
        t.step('while (diff < c[i] - i)', `diff ${diff} < ${D[i]}: print i + diff = ${i} + ${diff} = **${i + diff}**, then diff++.`, { diff: diff + 1, i }, (diff++, pic(i, { [i]: 'bad' })));
      }
      t.step('while (diff < c[i] - i)', `diff = ${diff} is no longer < ${D[i]}: all numbers of this gap are printed.`, { diff, i }, pic(i, { [i]: 'ok' }));
    }
    t.print('\n');
    t.step('printf("\\n");', out ? `Done. Missing: **${out.trim()}**.` : 'Done. **No number is missing.**', { diff }, pic());
  },
  tips: [
    'Time **O(n + d)** where d is the number of missing elements; no extra space. For an unsorted array use a hash table (bitset) H[low..high]: O(n) time.',
    'Only one missing in 1..n? Use the sum: n(n+1)/2 − sum (LeetCode 268, Missing Number). XOR also works and cannot overflow.',
    'The trick: value − index is constant while there are no gaps. The same idea finds the k-th missing positive in O(log n) with binary search (LeetCode 1539).',
  ],
});

VIS.add({
  id: 'array-pair-sum', sec: 6, order: 8, cat: 'Array ADT', title: 'Pair with sum K in a sorted array (two pointers)',
  intro: 'In a **sorted** array put i on the smallest and j on the biggest. If the sum is too small, only a bigger left value can help (i++). If it is too big, only a smaller right value can help (j--). One pass finds every pair.',
  file: 'pairsum.c',
  code: `
void PairSum(int S[], int n, int K) {
    int i = 0, j = n - 1;
    while (i < j) {
        if (S[i] + S[j] == K) { printf(" (%d,%d)", S[i], S[j]); i++; j--; }
        else if (S[i] + S[j] < K) i++;
        else j--;
    }
    printf("\\n");
}`,
  main: (inp) => `
int main(void) {
    int S[] = {${inp.S.join(', ')}};
    printf("Two pointer:");
    PairSum(S, ${inp.S.length}, ${inp.K});
    return 0;
}`,
  input: { S: [1, 3, 4, 5, 6, 8, 9, 10, 12, 14], K: 10 },
  fields: [
    { name: 'S', type: 'array', label: 'Sorted array (no repeats)', sorted: true, distinct: true, maxLen: 12 },
    { name: 'K', type: 'int', label: 'K (sum)', min: -200, max: 2000 },
  ],
  random() {
    const S = arrSortedDistinct(3 + Math.floor(Math.random() * 8), 1, 25);
    const K = Math.random() < 0.8 ? S[Math.floor(Math.random() * S.length)] + S[Math.floor(Math.random() * S.length)] : 100;
    return { S, K };
  },
  trace({ S, K }, t) {
    const n = S.length, found = {};
    let i = 0, j = n - 1, out = '';
    const pic = (cls = {}) => {
      const c = {};
      for (let x = 0; x < n; x++) if (x < i || x > j) c[x] = 'dim';
      Object.assign(c, found, cls);
      return [t.array(S, { ptr: { i, j }, cls: c, title: `S, K = ${K}` })];
    };
    t.print('Two pointer:');
    t.step('int i = 0, j = n - 1;', `i = 0 on the smallest (${S[0]}), j = ${j} on the biggest (${S[j]}).`, { K, i, j }, pic());
    for (;;) {
      if (!(i < j)) {
        t.step('while (i < j)', `i = ${i}, j = ${j}: i is not < j. Every pair has been checked.`, { K, i, j }, pic());
        break;
      }
      const s = S[i] + S[j];
      t.step('while (i < j)', `i = ${i} < j = ${j}: check S[${i}] + S[${j}] = ${S[i]} + ${S[j]} = **${s}**.`, { K, i, j, sum: s }, pic({ [i]: 'hl', [j]: 'hl' }));
      if (s === K) {
        out += ` (${S[i]},${S[j]})`;
        t.print(` (${S[i]},${S[j]})`);
        found[i] = 'ok'; found[j] = 'ok';
        t.step('if (S[i] + S[j] == K)', `${s} = K: **found (${S[i]},${S[j]})**. Neither can be in another pair (no repeats), so i++ and j--.`, { K, i: i + 1, j: j - 1, sum: s }, (i++, j--, pic()));
      } else if (s < K) {
        t.step('else if (S[i] + S[j] < K) i++;', `${s} < ${K}: too small. Even the biggest partner is not enough for ${S[i]}, so drop it: **i++**.`, { K, i: i + 1, j, sum: s }, (i++, pic()));
      } else {
        t.step('else j--;', `${s} > ${K}: too big. Even the smallest partner is too much for ${S[j]}, so drop it: **j--**.`, { K, i, j: j - 1, sum: s }, (j--, pic()));
      }
    }
    t.print('\n');
  },
  tips: [
    'Time **O(n)**, space O(1), but it needs a **sorted** array. Unsorted: hash table in O(n) time / O(max) space, or sort first (O(n log n)).',
    'Brute force with two loops checks n(n−1)/2 pairs: **O(n²)**.',
    'LeetCode 167 (Two Sum II, sorted) is exactly this; LeetCode 1 (Two Sum, unsorted) uses the hash table. 3Sum (LeetCode 15) = sort + this loop for every element.',
  ],
});
