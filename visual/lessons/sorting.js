/* 🎬 Visual lessons: sorting (section 19). Format: see assets/visual-core.js */

VIS.add({
  id: 'bubble-sort', sec: 19, order: 1, cat: 'Sorting', title: 'Bubble sort (with the "already sorted" flag)',
  intro: 'Each pass compares neighbours and swaps them if they are in the wrong order, so the biggest remaining element **bubbles** to the end. If a pass makes no swap, the array is sorted and we stop early (adaptive).',
  file: 'bubble.c',
  code: `
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

void Bubble(int A[], int n) {
    int i, j, flag;
    for (i = 0; i < n - 1; i++) {
        flag = 0;
        for (j = 0; j < n - i - 1; j++) {
            if (A[j] > A[j + 1]) {
                swap(&A[j], &A[j + 1]);
                flag = 1;
            }
        }
        if (flag == 0)
            break;
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    Bubble(A, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [8, 5, 7, 3, 2] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 8 }],
  random() {
    const n = 5 + Math.floor(Math.random() * 3);
    return { A: Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 40)) };
  },
  trace({ A }, t) {
    const n = A.length;
    const keys = A.map((_, i) => 'e' + i);
    let comps = 0, swaps = 0;
    const pic = (i, j, extra = {}) => {
      const cls = {};
      for (let k = n - i; k < n; k++) cls[k] = 'ok';
      Object.assign(cls, extra);
      return [t.array(A, { keys, cls, ptr: j !== undefined ? { j, 'j+1': j + 1 } : {}, title: `A, n = ${n}`, note: `comparisons ${comps} · swaps ${swaps}` })];
    };
    let i;
    for (i = 0; i < n - 1; i++) {
      let flag = 0;
      t.step(['for (i = 0; i < n - 1; i++)', 'flag = 0;'], `**Pass ${i + 1}**: flag = 0 (no swap yet). The last ${i} element${i === 1 ? ' is' : 's are'} already in place.`, { i, flag }, pic(i));
      for (let j = 0; j < n - i - 1; j++) {
        comps++;
        if (A[j] > A[j + 1]) {
          t.step('if (A[j] > A[j + 1])', `${A[j]} > ${A[j + 1]}: wrong order, swap them.`, { i, j, flag }, pic(i, j, { [j]: 'bad', [j + 1]: 'bad' }));
          [A[j], A[j + 1]] = [A[j + 1], A[j]];
          [keys[j], keys[j + 1]] = [keys[j + 1], keys[j]];
          swaps++; flag = 1;
          t.step(['swap(&A[j], &A[j + 1]);', 'flag = 1;'], `Swapped. flag = 1: this pass changed something.`, { i, j, flag }, pic(i, j, { [j]: 'hl', [j + 1]: 'hl' }));
        } else {
          t.step('if (A[j] > A[j + 1])', `${A[j]} ≤ ${A[j + 1]}: already in order, no swap.`, { i, j, flag }, pic(i, j, { [j]: 'hl', [j + 1]: 'hl' }));
        }
      }
      if (flag === 0) {
        t.step(['if (flag == 0)', 'break;'], `No swap in this pass: the array is **sorted**, stop early.`, { i, flag }, pic(n));
        break;
      }
      t.step('if (flag == 0)', `Pass ${i + 1} done: **${A[n - i - 1]}** is now in its final place.`, { i, flag }, pic(i + 1));
    }
    if (i === n - 1) t.step('for (i = 0; i < n - 1; i++)', `i = ${i} is not < n − 1: all passes done. Sorted with ${comps} comparisons and ${swaps} swaps.`, { i }, pic(n));
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Comparisons: worst (n−1) + (n−2) + … + 1 = **n(n−1)/2 → O(n²)**. With the flag, an already sorted array takes one pass: **O(n)** (adaptive).',
    'Bubble sort is **stable**: equal elements are never swapped (`>` not `>=`).',
    'After k passes the k largest elements are in place, so k passes of bubble sort give the k largest elements.',
  ],
});

const SORT_RAND = (lo, hi, nMin, nMax) => {
  const n = nMin + Math.floor(Math.random() * (nMax - nMin + 1));
  const r = Math.random();
  let A = Array.from({ length: n }, () => lo + Math.floor(Math.random() * (hi - lo + 1)));
  if (r < 0.15) A.sort((a, b) => a - b);                       // already sorted
  else if (r < 0.3) A.sort((a, b) => b - a);                   // reverse sorted
  else if (r < 0.45) A = A.map((x, i) => (i % 3 === 0 ? A[0] : x)); // duplicates
  return { A };
};

VIS.add({
  id: 'insertion-sort', sec: 19, order: 2, cat: 'Sorting', title: 'Insertion sort',
  intro: 'The left part A[0..i−1] is always sorted. Each pass takes the next element **x** out, shifts the bigger elements of the sorted part one place right, and drops x into the gap. Very fast on almost-sorted data and on linked lists.',
  file: 'insertion.c',
  code: `
void Insertion(int A[], int n) {
    int i, j, x;
    for (i = 1; i < n; i++) {
        j = i - 1;
        x = A[i];
        while (j > -1 && A[j] > x) {
            A[j + 1] = A[j];
            j--;
        }
        A[j + 1] = x;
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    Insertion(A, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [8, 5, 7, 3, 9, 2] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 8 }],
  random() { return SORT_RAND(1, 40, 4, 7); },
  trace({ A }, t) {
    const n = A.length;
    const keys = A.map((_, i) => 'e' + i);
    let gap = null, x = null, xKey = null, shifts = 0;
    const pic = (i, extra = {}, ptr = {}) => {
      const a = A.map((v, k) => (k === gap ? null : v));
      const cls = {};
      for (let k = i + 1; k < n; k++) cls[k] = 'dim';
      Object.assign(cls, extra);
      return [
        t.array(a, { keys, cls, ptr, title: `A, n = ${n}`, note: `sorted part A[0..${Math.min(i, n - 1) - (gap === null ? 0 : 1)}] · shifts ${shifts}` }),
        t.array([x], { title: 'x', cls: { 0: 'mark' } }),
      ];
    };
    let i;
    for (i = 1; i < n; i++) {
      let j = i - 1;
      x = A[i]; xKey = keys[i]; keys[i] = 'gap'; gap = i;
      t.step(['for (i = 1; i < n; i++)', 'j = i - 1;', 'x = A[i];'], `**Pass ${i}**: take x = A[${i}] = **${x}** out. A[0..${i - 1}] is sorted; find where ${x} goes in it.`, { i, j, x }, pic(i, {}, { i, j }));
      for (;;) {
        if (j > -1 && A[j] > x) {
          t.step('while (j > -1 && A[j] > x)', `A[${j}] = ${A[j]} > x = ${x}: ${A[j]} must move **one place right**.`, { i, j, x }, pic(i, { [j]: 'bad' }, { j }));
          A[j + 1] = A[j];
          [keys[j], keys[j + 1]] = [keys[j + 1], keys[j]];
          gap = j; shifts++;
          j--;
          t.step(['A[j + 1] = A[j];', 'j--;'], `Shifted ${A[j + 1]} to index ${j + 2}. The gap is now at index ${j + 1}; j = ${j}.`, { i, j, x }, pic(i, { [j + 2]: 'hl' }, { j }));
        } else {
          const why = j === -1 ? `j = −1: we reached the **front**, nothing smaller than ${x} on the left.` : `A[${j}] = ${A[j]} ≤ x = ${x}: stop, ${x} belongs **right after** ${A[j]}.`;
          t.step('while (j > -1 && A[j] > x)', why, { i, j, x }, pic(i, j > -1 ? { [j]: 'hl' } : {}, { j }));
          break;
        }
      }
      A[j + 1] = x; keys[j + 1] = xKey; gap = null;
      t.step('A[j + 1] = x;', `Drop x = **${x}** into the gap at index ${j + 1}. Now A[0..${i}] is sorted.`, { i, j, x }, pic(i, { [j + 1]: 'new' }, { 'j+1': j + 1 }));
    }
    const all = {}; for (let k = 0; k < n; k++) all[k] = 'ok';
    t.step('for (i = 1; i < n; i++)', `i = ${i} is not < n: every element was inserted. **Sorted** with ${shifts} shifts.`, { i, x }, pic(n, all));
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Worst case (reverse sorted): 1 + 2 + … + (n−1) = **O(n²)** comparisons and shifts. Already sorted: one comparison per pass → **O(n)** (adaptive).',
    'It is **stable** (`A[j] > x`, not `>=`) and sorts in place: O(1) extra space.',
    'The picture shows an empty gap; in memory A[j] still holds its old copy until it is overwritten. That is why x must be saved first.',
    'Used inside real libraries (introsort, Timsort) for small parts. LeetCode 147 asks it on a linked list.',
  ],
});

VIS.add({
  id: 'selection-sort', sec: 19, order: 3, cat: 'Sorting', title: 'Selection sort',
  intro: 'Pass i finds the **smallest** element of A[i..n−1] (k = its index) and swaps it into position i. Only **one swap per pass**, so it is the sort with the fewest swaps.',
  file: 'selection.c',
  code: `
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

void SelectionSort(int A[], int n) {
    int i, j, k;
    for (i = 0; i < n - 1; i++) {
        k = i;
        for (j = i + 1; j < n; j++) {
            if (A[j] < A[k])
                k = j;
        }
        swap(&A[i], &A[k]);
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    SelectionSort(A, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [8, 6, 3, 2, 5, 4] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 8 }],
  random() { return SORT_RAND(1, 40, 4, 7); },
  trace({ A }, t) {
    const n = A.length;
    const keys = A.map((_, i) => 'e' + i);
    let comps = 0, swaps = 0;
    const pic = (i, ptr, extra = {}) => {
      const cls = {};
      for (let q = 0; q < i; q++) cls[q] = 'ok';
      Object.assign(cls, extra);
      return [t.array(A, { keys, cls, ptr, title: `A, n = ${n}`, note: `comparisons ${comps} · swaps ${swaps}` })];
    };
    let i;
    for (i = 0; i < n - 1; i++) {
      let k = i;
      t.step(['for (i = 0; i < n - 1; i++)', 'k = i;'], `**Pass ${i + 1}**: fill position ${i}. Start with k = ${i}: the smallest so far is A[${i}] = ${A[i]}.`, { i, k }, pic(i, { i, k }, { [k]: 'mark' }));
      for (let j = i + 1; j < n; j++) {
        comps++;
        if (A[j] < A[k]) {
          const old = A[k];
          k = j;
          t.step(['if (A[j] < A[k])', 'k = j;'], `A[${j}] = ${A[j]} < ${old}: **new minimum**, k = ${j}.`, { i, j, k }, pic(i, { i, j, k }, { [k]: 'mark' }));
        } else {
          t.step('if (A[j] < A[k])', `A[${j}] = ${A[j]} ≥ ${A[k]}: not smaller, k stays ${k}.`, { i, j, k }, pic(i, { i, j, k }, { [j]: 'hl', [k]: 'mark' }));
        }
      }
      [A[i], A[k]] = [A[k], A[i]];
      [keys[i], keys[k]] = [keys[k], keys[i]];
      swaps++;
      const say = k === i ? `A[${i}] = ${A[i]} was already the smallest: swap with itself. **${A[i]}** is in its final place.`
        : `Swap A[${i}] and A[${k}]: the minimum **${A[i]}** goes to index ${i}, its final place.`;
      t.step('swap(&A[i], &A[k]);', say, { i, k }, pic(i, { i, k }, { [i]: 'ok', [k]: k === i ? 'ok' : 'hl' }));
    }
    t.step('for (i = 0; i < n - 1; i++)', `i = ${i} is not < n − 1: the last element is automatically the biggest. **Sorted** with ${swaps} swaps.`, { i }, pic(n, {}));
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Always n(n−1)/2 comparisons → **O(n²)** even if the array is already sorted (not adaptive). But only **n−1 swaps**: O(n).',
    'Not stable: the long-distance swap can jump an element over an equal one (e.g. 5a 5b 2 → 2 5b 5a).',
    'After k passes the **k smallest** elements are in place, so k passes give the k smallest elements.',
  ],
});

VIS.add({
  id: 'quick-sort', sec: 19, order: 4, cat: 'Sorting', title: 'Quick sort (pivot = first element)',
  intro: 'partition() picks the first element as the **pivot**, moves i right to find an element bigger than the pivot and j left to find one not bigger, and swaps them. When i and j cross, the pivot is swapped to index j: its **final place**. Then both sides are sorted the same way. A[n] = INT_MAX (∞) is a wall so that i always stops.',
  file: 'quick.c',
  head: '#include <stdio.h>\n#include <limits.h>\n',
  code: `
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

int partition(int A[], int l, int h) {
    int pivot = A[l];
    int i = l, j = h;
    do {
        do { i++; } while (A[i] <= pivot);
        do { j--; } while (A[j] > pivot);
        if (i < j) swap(&A[i], &A[j]);
    } while (i < j);
    swap(&A[l], &A[j]);
    return j;
}

void QuickSort(int A[], int l, int h) {
    int j;
    if (l < h) {
        j = partition(A, l, h);
        QuickSort(A, l, j);
        QuickSort(A, j + 1, h);
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}, INT_MAX};
    int n = ${inp.A.length};
    QuickSort(A, 0, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [10, 16, 8, 12, 15, 6, 3] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 8 }],
  random() { return SORT_RAND(1, 30, 4, 7); },
  trace({ A: inA }, t) {
    const n = inA.length, INF = 2147483647;
    const A = [...inA, INF];
    const keys = A.map((_, i) => 'e' + i);
    const show = (v) => (v === INF ? '∞' : v);
    const placed = new Set(), frames = [], done = [];
    const pic = (l, h, ptr, extra = {}) => {
      const cls = {};
      for (let k = 0; k <= n; k++) if (k < l || k >= h) cls[k] = 'dim';
      placed.forEach((k) => { cls[k] = 'ok'; });
      Object.assign(cls, extra);
      return [
        t.array(A.map(show), { keys, cls, ptr, title: `A (A[${n}] = INT_MAX = ∞)`, note: `${placed.size} of ${n} pivots in their final place` }),
        t.calls(frames, { title: 'Calls', done }),
      ];
    };
    const swapA = (p, q) => { [A[p], A[q]] = [A[q], A[p]]; [keys[p], keys[q]] = [keys[q], keys[p]]; };

    function partition(l, h) {
      frames.push(`partition(A, ${l}, ${h})`);
      const pivot = A[l];
      let i = l, j = h;
      t.step(['j = partition(A, l, h);', 'int pivot = A[l];', 'int i = l, j = h;'], `Partition A[${l}..${h - 1}]: **pivot = ${pivot}** (the first element). i = ${l}, j = ${h} (A[${h}] = ${show(A[h])} is the wall).`, { l, h, pivot, i, j }, pic(l, h, { i, j }, { [l]: 'mark' }));
      do {
        const i0 = i;
        do { i++; } while (A[i] <= pivot);
        const skipI = i - i0 - 1;
        t.step('do { i++; }', `i moves right${skipI ? ` over ${skipI} value${skipI > 1 ? 's' : ''} ≤ ${pivot}` : ''} and stops at A[${i}] = **${show(A[i])}** > ${pivot}${i >= h ? ' (the wall or beyond)' : ''}.`, { l, h, pivot, i, j }, pic(l, h, { i, j }, { [l]: 'mark', [i]: 'hl' }));
        const j0 = j;
        do { j--; } while (A[j] > pivot);
        const skipJ = j0 - j - 1;
        t.step('do { j--; }', `j moves left${skipJ ? ` over ${skipJ} value${skipJ > 1 ? 's' : ''} > ${pivot}` : ''} and stops at A[${j}] = **${A[j]}** ≤ ${pivot}${j === l ? ' (the pivot itself)' : ''}.`, { l, h, pivot, i, j }, pic(l, h, { i, j }, { [l]: 'mark', [i]: 'hl', [j]: 'hl' }));
        if (i < j) {
          const a = A[i], b = A[j];
          swapA(i, j);
          t.step(['if (i < j) swap(&A[i], &A[j]);', '} while (i < j);'], `i = ${i} < j = ${j}: swap ${a} and ${b}, so the big one goes right and the small one goes left. Loop again.`, { l, h, pivot, i, j }, pic(l, h, { i, j }, { [l]: 'mark', [i]: 'hl', [j]: 'hl' }));
        } else {
          t.step(['if (i < j) swap(&A[i], &A[j]);', '} while (i < j);'], `i = ${i} ≥ j = ${j}: the pointers **crossed**. No swap; the loop ends. Index j is the pivot's place.`, { l, h, pivot, i, j }, pic(l, h, { i, j }, { [l]: 'mark', [j]: 'hl' }));
        }
      } while (i < j);
      swapA(l, j);
      placed.add(j); done.push(`${pivot} → A[${j}]`);
      t.step(['swap(&A[l], &A[j]);', 'return j;'], j === l ? `Swap A[${l}] with itself: pivot **${pivot}** stays at index ${j}, its final place. Return ${j}.`
        : `Swap the pivot A[${l}] with A[${j}]: **${pivot}** lands at index ${j}, its final place. Everything left of it is ≤ ${pivot}, everything right is > ${pivot}. Return ${j}.`, { l, h, pivot, i, j }, pic(l, h, { j }, { [j]: 'ok' }));
      frames.pop();
      return j;
    }
    function QuickSort(l, h) {
      frames.push(`QuickSort(A, ${l}, ${h})`);
      if (l < h) {
        t.step('if (l < h)', `QuickSort(A, ${l}, ${h}): l < h, so A[${l}..${h - 1}] has ${h - l} element${h - l > 1 ? 's' : ''}. Partition it.`, { l, h }, pic(l, h, { l, h }));
        const j = partition(l, h);
        t.step('QuickSort(A, l, j);', `Pivot at j = ${j}. Now sort the **left** part A[${l}..${j - 1}]; A[${j}] = ${A[j]} is its wall.`, { l, h, j }, pic(l, j, { l, j }));
        QuickSort(l, j);
        t.step('QuickSort(A, j + 1, h);', `Left part done. Now sort the **right** part A[${j + 1}..${h - 1}].`, { l, h, j }, pic(j + 1, h, { 'j+1': j + 1, h }));
        QuickSort(j + 1, h);
      } else {
        t.step('if (l < h)', `QuickSort(A, ${l}, ${h}): l = h, the part is **empty**. Return.`, { l, h }, pic(l, h, { 'l=h': l }));
      }
      frames.pop();
    }
    QuickSort(0, n);
    t.step('void QuickSort', `All calls have returned: every element was a pivot once and is in its final place. **Sorted.**`, {}, pic(0, n, {}));
    t.print(A.slice(0, n).join(' ') + ' \n');
  },
  tips: [
    'Average and best: **O(n log n)** (pivot near the middle). Worst: **O(n²)** when the array is already sorted, because pivot = first element is then the smallest every time.',
    'Fix the worst case by picking the middle or a random element as pivot (swap it to A[l] first).',
    'Not stable, but in place: only the recursion stack, O(log n) on average.',
    'Partition alone solves "k-th smallest" (quickselect, LeetCode 215) in O(n) average: recurse into one side only.',
  ],
});

VIS.add({
  id: 'merge-sort', sec: 19, order: 5, cat: 'Sorting', title: 'Merge sort (recursive)',
  intro: 'MergeSort splits A[l..h] at mid, sorts both halves by recursion, then **Merge** joins the two sorted halves: it always copies the smaller front element into the helper array B, then copies B back into A. One element is already sorted.',
  file: 'rmerge.c',
  code: `
void Merge(int A[], int l, int mid, int h) {
    int i = l, j = mid + 1, k = l;
    int B[100];
    while (i <= mid && j <= h) {
        if (A[i] < A[j])
            B[k++] = A[i++];
        else
            B[k++] = A[j++];
    }
    for (; i <= mid; i++)
        B[k++] = A[i];
    for (; j <= h; j++)
        B[k++] = A[j];
    for (i = l; i <= h; i++)
        A[i] = B[i];
}

void MergeSort(int A[], int l, int h) {
    int mid;
    if (l < h) {
        mid = (l + h) / 2;
        MergeSort(A, l, mid);
        MergeSort(A, mid + 1, h);
        Merge(A, l, mid, h);
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    MergeSort(A, 0, n - 1);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [9, 3, 7, 5, 6, 4] },
  fields: [{ name: 'A', type: 'array', label: 'Array', maxLen: 8 }],
  random() { return SORT_RAND(1, 40, 3, 7); },
  trace({ A }, t) {
    const n = A.length;
    let keys = A.map((_, i) => 'e' + i);
    const B = Array(n).fill(null);
    const frames = [];
    const pic = (l, h, ptrA = {}, clsA = {}, ptrB = {}, clsB = {}) => {
      const ca = {};
      for (let q = 0; q < n; q++) if (q < l || q > h) ca[q] = 'dim';
      Object.assign(ca, clsA);
      const cb = {};
      for (let q = 0; q < n; q++) if (q < l || q > h) cb[q] = 'dim';
      Object.assign(cb, clsB);
      return [
        t.array(A, { keys, cls: ca, ptr: ptrA, title: `A, working on A[${l}..${h}]` }),
        t.array(B, { cls: cb, ptr: ptrB, title: 'B (helper array inside Merge)' }),
        t.calls(frames, { title: 'Calls' }),
      ];
    };
    const part = (p, q) => A.slice(p, q + 1).join(' ');

    function Merge(l, mid, h) {
      frames.push(`Merge(A, ${l}, ${mid}, ${h})`);
      B.fill(null);
      const src = [];
      let i = l, j = mid + 1, k = l;
      const half = () => { const c = {}; for (let q = l; q <= h; q++) c[q] = (q <= mid ? q < i : q < j) ? 'dim' : ''; return c; };
      t.step(['Merge(A, l, mid, h);', 'int i = l, j = mid + 1, k = l;'], `Both halves are sorted: [${part(l, mid)}] and [${part(mid + 1, h)}]. **Merge** them into B. i = ${i}, j = ${j}, k = ${k}.`, { l, mid, h, i, j, k }, pic(l, h, { i, j }, {}, { k }));
      while (i <= mid && j <= h) {
        const a = A[i], b = A[j];
        if (a < b) {
          src[k] = i; B[k++] = A[i++];
          t.step(['if (A[i] < A[j])', 'B[k++] = A[i++];'], `${a} < ${b}: copy the smaller, **${a}** (left half), to B[${k - 1}].`, { l, mid, h, i, j, k }, pic(l, h, { i, j }, { ...half(), [i - 1]: 'dim', [j]: 'hl' }, { k }, { [k - 1]: 'new' }));
        } else {
          src[k] = j; B[k++] = A[j++];
          t.step(['if (A[i] < A[j])', 'B[k++] = A[j++];'], `${a} is not < ${b}: copy **${b}** (right half) to B[${k - 1}].`, { l, mid, h, i, j, k }, pic(l, h, { i, j }, { ...half(), [i]: 'hl' }, { k }, { [k - 1]: 'new' }));
        }
      }
      for (; i <= mid; i++) {
        src[k] = i; B[k++] = A[i];
        t.step(['for (; i <= mid; i++)', 'B[k++] = A[i];'], `The right half is used up: copy the leftover **${A[i]}** to B[${k - 1}].`, { l, mid, h, i, j, k }, pic(l, h, { i }, half(), { k }, { [k - 1]: 'new' }));
      }
      for (; j <= h; j++) {
        src[k] = j; B[k++] = A[j];
        t.step(['for (; j <= h; j++)', 'B[k++] = A[j];'], `The left half is used up: copy the leftover **${A[j]}** to B[${k - 1}].`, { l, mid, h, i, j, k }, pic(l, h, { j }, half(), { k }, { [k - 1]: 'new' }));
      }
      const old = keys.slice();
      for (i = l; i <= h; i++) { A[i] = B[i]; keys[i] = old[src[i]]; }
      const ok = {}; for (let q = l; q <= h; q++) ok[q] = l === 0 && h === n - 1 ? 'ok' : 'new';
      t.step(['for (i = l; i <= h; i++)', 'A[i] = B[i];'], `Copy B[${l}..${h}] back into A. Now A[${l}..${h}] = [${part(l, h)}] is **sorted**.`, { l, mid, h, i, j, k }, pic(l, h, {}, ok));
      frames.pop();
    }
    function MergeSort(l, h) {
      frames.push(`MergeSort(A, ${l}, ${h})`);
      if (l < h) {
        const mid = Math.floor((l + h) / 2);
        t.step(['if (l < h)', 'mid = (l + h) / 2;'], `A[${l}..${h}] = [${part(l, h)}] has ${h - l + 1} elements: split at mid = ${mid} into A[${l}..${mid}] and A[${mid + 1}..${h}].`, { l, h, mid }, pic(l, h, { l, mid, h }));
        MergeSort(l, mid);
        MergeSort(mid + 1, h);
        Merge(l, mid, h);
      } else {
        t.step('if (l < h)', `A[${l}..${h}] is one element (${A[l]}): it is already sorted. Return.`, { l, h }, pic(l, h, { l }, { [l]: 'hl' }));
      }
      frames.pop();
    }
    MergeSort(0, n - 1);
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Always **O(n log n)**: log n levels of splitting, and each level merges n elements. Best = worst.',
    'Needs the extra array B: **O(n) space**, so it is not in place. Good for linked lists (no B needed) and for external sorting of huge files.',
    'With `A[i] <= A[j]` the merge takes the left element first on ties, which makes it **stable**.',
    'Interview: merge two sorted lists (LeetCode 21), sort a list (148), count inversions during the merge.',
  ],
});

VIS.add({
  id: 'count-sort', sec: 19, order: 6, cat: 'Sorting', title: 'Count sort',
  intro: 'Make a count array C with one cell per possible value (0..max). Count how many times each value appears, then walk C from left to right and write each value back into A as many times as it was counted. No comparisons at all.',
  file: 'count.c',
  code: `
int findMax(int A[], int n) {
    int max = A[0];
    int i;
    for (i = 1; i < n; i++)
        if (A[i] > max)
            max = A[i];
    return max;
}

void CountSort(int A[], int n) {
    int max, i, j;
    int *C;
    max = findMax(A, n);
    C = (int *)malloc(sizeof(int) * (max + 1));
    for (i = 0; i < max + 1; i++)
        C[i] = 0;
    for (i = 0; i < n; i++)
        C[A[i]]++;
    i = 0; j = 0;
    while (j < max + 1) {
        if (C[j] > 0) {
            A[i++] = j;
            C[j]--;
        } else
            j++;
    }
    free(C);
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    CountSort(A, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [6, 3, 9, 10, 6, 3, 8] },
  fields: [{ name: 'A', type: 'array', label: 'Array (values 0 to 15)', min: 0, max: 15, maxLen: 8 }],
  random() { return SORT_RAND(0, 15, 4, 8); },
  trace({ A }, t) {
    const n = A.length;
    const max = Math.max(...A);
    const C = Array(max + 1).fill(null);
    const pic = (clsA = {}, ptrA = {}, clsC = {}, ptrC = {}) => [
      t.array(A, { cls: clsA, ptr: ptrA, title: `A, n = ${n}` }),
      t.array(C, { cls: clsC, ptr: ptrC, title: `C (count of each value 0..${max})` }),
    ];
    t.step(['max = findMax(A, n);', 'int max = A[0];', 'for (i = 1; i < n; i++)', 'return max;'], `findMax scans A once: the biggest value is **${max}**. So C needs max + 1 = ${max + 1} cells (index 0..${max}).`, { max }, pic(Object.fromEntries(A.map((v, q) => [q, v === max ? 'mark' : '']))));
    C.fill(0);
    t.step(['C = (int *)malloc(sizeof(int) * (max + 1));', 'for (i = 0; i < max + 1; i++)', 'C[i] = 0;'], `Create C with ${max + 1} cells and set them all to **0**.`, { max }, pic());
    let i, j;
    for (i = 0; i < n; i++) {
      C[A[i]]++;
      t.step(['for (i = 0; i < n; i++)', 'C[A[i]]++;'], `A[${i}] = ${A[i]}: add one to **C[${A[i]}]** → ${C[A[i]]}.`, { max, i }, pic({ [i]: 'hl' }, { i }, { [A[i]]: 'new' }, { [A[i]]: 'A[i]' }));
    }
    i = 0; j = 0;
    const back = (extraC = {}) => { const c = {}; for (let q = 0; q < n; q++) c[q] = q < i ? 'ok' : 'dim'; return [c, extraC]; };
    t.step(['i = 0; j = 0;', 'while (j < max + 1)'], `Counting done. Now walk C with j and write the values back into A with i. The old values in A are no longer needed.`, { max, i, j }, pic(back()[0], { i }, {}, { j }));
    while (j < max + 1) {
      if (C[j] > 0) {
        A[i++] = j; C[j]--;
        const c = back()[0]; c[i - 1] = 'new';
        t.step(['if (C[j] > 0)', 'A[i++] = j;', 'C[j]--;'], `C[${j}] > 0: write **${j}** into A[${i - 1}] and count one less: C[${j}] = ${C[j]}.`, { max, i, j }, pic(c, { i }, { [j]: 'hl' }, { j }));
      } else {
        j++;
        t.step(['if (C[j] > 0)', 'j++;'], `C[${j - 1}] = 0: no (more) ${j - 1}s. Move on: j = ${j}.`, { max, i, j }, pic(back()[0], { i }, { [j - 1]: 'dim' }, { j }));
      }
    }
    const all = {}; for (let q = 0; q < n; q++) all[q] = 'ok';
    t.step(['while (j < max + 1)', 'free(C);'], `j = ${j} = max + 1: all of C is used. Free C. A is **sorted**.`, { max, i, j }, pic(all));
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Time **O(n + max)**, space **O(max)** for C. Great when values are small whole numbers (marks, ages, digits), useless for values like 1 000 000 000.',
    'It never compares two elements, so the O(n log n) lower bound for comparison sorts does not apply.',
    'Negative numbers: shift every value by −min first (C index = A[i] − min).',
    'LeetCode 75 (Sort Colors), 1122 (Relative Sort Array) and 274 (H-Index) are count-sort ideas.',
  ],
});

VIS.add({
  id: 'radix-sort', sec: 19, order: 7, cat: 'Sorting', title: 'Radix sort (10 bins)',
  intro: 'Sort by the **last digit** first, then the tens digit, then the hundreds. Each pass drops every number at the end of the bin (linked list) of its digit, then empties bins 0..9 in order back into A. Because each pass keeps the order of equal digits (stable), after the last digit the array is sorted.',
  file: 'radix.c',
  code: `
struct Node {
    int data;
    struct Node *next;
};

void Insert(struct Node **bin, int x) {   /* at the end */
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    if (*bin == NULL) { *bin = t; return; }
    struct Node *p = *bin;
    while (p->next) p = p->next;
    p->next = t;
}

int Delete(struct Node **bin) {           /* from the front */
    struct Node *p = *bin;
    int x = p->data;
    *bin = p->next;
    free(p);
    return x;
}

void RadixSort(int A[], int n) {
    struct Node *Bins[10];
    int max, exp, i, j, d;
    max = A[0];
    for (i = 1; i < n; i++)
        if (A[i] > max)
            max = A[i];
    for (d = 0; d < 10; d++)
        Bins[d] = NULL;
    for (exp = 1; max / exp > 0; exp *= 10) {
        for (i = 0; i < n; i++)
            Insert(&Bins[(A[i] / exp) % 10], A[i]);
        j = 0;
        for (d = 0; d < 10; d++)
            while (Bins[d] != NULL)
                A[j++] = Delete(&Bins[d]);
    }
}`,
  main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    int n = ${inp.A.length};
    RadixSort(A, n);
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\\n");
    return 0;
}`,
  input: { A: [237, 146, 259, 348, 152, 163, 48] },
  fields: [{ name: 'A', type: 'array', label: 'Array (values 0 to 999)', min: 0, max: 999, maxLen: 8 }],
  random() { return SORT_RAND(0, Math.random() < 0.3 ? 99 : 999, 4, 7); },
  trace({ A }, t) {
    const n = A.length;
    const bins = Array.from({ length: 10 }, () => []);
    const digitName = { 1: 'ones', 10: 'tens', 100: 'hundreds' };
    const pic = (clsA = {}, ptrA = {}, binHl = null, title = `A, n = ${n}`) => [
      t.array(A, { cls: clsA, ptr: ptrA, title }),
      t.table(['d', 'Bins[d] (front → end)'], bins.map((b, d) => [d, b.join(' → ')]), { rcls: binHl === null ? {} : { [binHl]: 'hl' }, title: 'Bins (one linked list per digit)' }),
    ];
    let max = A[0];
    for (let q = 1; q < n; q++) if (A[q] > max) max = A[q];
    t.step(['max = A[0];', 'for (i = 1; i < n; i++)', 'max = A[i];'], `Find the biggest value: max = **${max}**. Its number of digits = number of passes.`, { max }, pic(Object.fromEntries(A.map((v, q) => [q, v === max ? 'mark' : '']))));
    t.step(['for (d = 0; d < 10; d++)@1', 'Bins[d] = NULL;'], 'All 10 bins start **empty** (NULL).', { max }, pic());
    let exp, pass = 0;
    for (exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      pass++;
      const dn = digitName[exp] || `digit ${exp}`;
      t.step('for (exp = 1; max / exp > 0; exp *= 10)', `**Pass ${pass}**: exp = ${exp}, max / exp = ${Math.floor(max / exp)} > 0. Sort by the **${dn}** digit: (A[i] / ${exp}) % 10.`, { max, exp }, pic());
      for (let i = 0; i < n; i++) {
        const d = Math.floor(A[i] / exp) % 10;
        bins[d].push(A[i]);
        const c = {}; for (let q = 0; q < i; q++) c[q] = 'dim'; c[i] = 'hl';
        t.step(['for (i = 0; i < n; i++)', 'Insert(&Bins[(A[i] / exp) % 10], A[i]);'], `${A[i]}: (${A[i]} / ${exp}) % 10 = **${d}** → add it at the end of bin ${d}.`, { max, exp, i }, pic(c, { i }, d));
      }
      let j = 0;
      for (let d = 0; d < 10; d++) {
        while (bins[d].length) {
          A[j++] = bins[d].shift();
          const c = {}; for (let q = 0; q < n; q++) c[q] = q < j - 1 ? 'new' : q === j - 1 ? 'hl' : 'dim';
          t.step(['for (d = 0; d < 10; d++)@2', 'A[j++] = Delete(&Bins[d]);'], `Take the front of bin ${d} (**${A[j - 1]}**) and write it to A[${j - 1}].`, { max, exp, j, d }, pic(c, { j }, d, `A after pass ${pass} (filling)`));
        }
      }
    }
    const all = {}; for (let q = 0; q < n; q++) all[q] = 'ok';
    t.step('for (exp = 1; max / exp > 0; exp *= 10)', `exp = ${exp}: max / exp = ${Math.floor(max / exp)}, no more digits. After ${pass} pass${pass > 1 ? 'es' : ''} A is **sorted**.`, { max, exp }, pic(all));
    t.print(A.join(' ') + ' \n');
  },
  tips: [
    'Time **O(d · (n + 10))** where d = number of digits of max: linear for fixed-size keys. Space O(n + 10) for the bin nodes.',
    'Bins must be **FIFO** (insert at the end, delete from the front). Otherwise the order from the earlier digit is lost and the result is wrong.',
    'Start from the **least significant** digit (LSD). Bin/bucket sort is the same idea with one bin per value.',
    'LeetCode 164 (Maximum Gap) expects radix or bucket sort for O(n).',
  ],
});
