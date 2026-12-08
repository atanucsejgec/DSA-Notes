/* 🎬 Visual lessons: hashing and graphs (sections 20, 21). Format: see assets/visual-core.js */

// arrays drawn with from: 1 — cls is keyed by the real index; give every cell an explicit class
const hgFrom1 = (cls, n) => { const c = {}; for (let i = 1; i <= n; i++) c[i] = cls[i] || 'plain'; return c; };

/* ---------------------------------------------------------------- Hashing: chaining */
VIS.add({
  id: 'hash-chaining', sec: 20, order: 1, cat: 'Hashing', title: 'Hashing with chaining (sorted chains)',
  intro: 'The table HT has 10 cells; each cell is the head of a **linked list** (a chain). A key goes into chain HT[key % 10] and the chain is kept **sorted**, so a search can stop early. Collisions are no problem: the chain just grows.',
  file: 'chaining.c',
  head: '#include <stdio.h>\n#include <stdlib.h>\n#define SIZE 10\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n',
  code: `
int hash(int key) { return key % SIZE; }

void SortedInsert(struct Node **H, int x) {
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    if (*H == NULL || x < (*H)->data) {     // empty chain or new first node
        t->next = *H;
        *H = t;
        return;
    }
    struct Node *p = *H, *q = NULL;
    while (p && p->data < x) { q = p; p = p->next; }
    t->next = q->next;
    q->next = t;
}

void Insert(struct Node *HT[], int key) {
    SortedInsert(&HT[hash(key)], key);
}

struct Node *Search(struct Node *HT[], int key) {
    struct Node *p = HT[hash(key)];
    while (p && p->data <= key) {           // sorted: stop once data > key
        if (p->data == key) return p;
        p = p->next;
    }
    return NULL;
}`,
  main: (inp) => `
int main(void) {
    struct Node *HT[SIZE] = {NULL};
    int keys[] = {${inp.keys.join(', ')}};
    for (int i = 0; i < ${inp.keys.length}; i++) Insert(HT, keys[i]);

    for (int i = 0; i < SIZE; i++) {
        printf("%d:", i);
        for (struct Node *p = HT[i]; p; p = p->next) printf(" %d", p->data);
        printf("\\n");
    }
    printf("search ${inp.key}: %s\\n", Search(HT, ${inp.key}) ? "found" : "not found");

    for (int i = 0; i < SIZE; i++)
        while (HT[i]) { struct Node *t = HT[i]; HT[i] = t->next; free(t); }
    return 0;
}`,
  input: { keys: [16, 12, 25, 39, 6, 122, 5, 68, 75], key: 25 },
  fields: [
    { name: 'keys', type: 'array', label: 'Keys to insert', min: 0, max: 999, maxLen: 10, distinct: true },
    { name: 'key', type: 'int', label: 'Search key', min: 0, max: 999 },
  ],
  random() {
    const s = new Set(); const n = 5 + Math.floor(Math.random() * 5);
    while (s.size < n) s.add(Math.floor(Math.random() * 150));
    const keys = [...s];
    return { keys, key: Math.random() < 0.6 ? keys[Math.floor(Math.random() * n)] : Math.floor(Math.random() * 150) };
  },
  trace({ keys, key }, t) {
    const SIZE = 10, nodes = {}, HT = Array(SIZE).fill(null);
    let nid = 0;
    const chain = (h) => { const o = []; for (let x = HT[h]; x !== null; x = nodes[x].next) o.push(x); return o; };
    const txt = (h) => { const c = chain(h).map((x) => nodes[x].v); return c.length ? c.join(' → ') + ' → NULL' : 'NULL'; };
    const val = (id) => (id === null ? null : nodes[id].v);
    const pic = (h, o = {}) => {
      const rows = HT.map((_, i) => [i, txt(i)]);
      const views = [t.table(['i', 'HT[i] (chain)'], rows, { rcls: { [h]: o.row || 'hl' }, title: 'Hash table HT, hash(x) = x % 10' })];
      const order = chain(h), ns = {}, at = {};
      order.forEach((x) => { ns[x] = nodes[x]; });
      if (o.tn && !order.includes(o.tn)) { ns[o.tn] = nodes[o.tn]; at[o.tn] = [o.slot || 0, 1]; }
      const ptr = {};
      if (order.length) ptr[`HT[${h}]`] = order[0];
      Object.entries(o.ptr || {}).forEach(([k, v]) => { if (v !== null) ptr[k] = v; });
      if (Object.keys(ns).length) views.unshift(t.list(ns, order, { ptr, cls: o.cls || {}, at, title: `Chain HT[${h}]` }));
      else views.unshift(t.note(`Chain HT[${h}] is empty (NULL).`, { title: `Chain HT[${h}]` }));
      return views;
    };
    for (const x of keys) {
      const h = x % SIZE;
      t.step('SortedInsert(&HT[hash(key)], key);', `Insert **${x}**: hash(${x}) = ${x} % 10 = **${h}**, so it goes into chain HT[${h}].`, { key: x, 'hash(key)': h }, pic(h));
      const tn = 'n' + nid++;
      nodes[tn] = { v: x, next: null };
      t.step(['struct Node *t = malloc', 't->data = x;', 't->next = NULL;'], `Make a new node **t** with data ${x} and next = NULL.`, { x, t: x }, pic(h, { tn, ptr: { t: tn }, cls: { [tn]: 'new' } }));
      const head = HT[h];
      if (head === null || x < nodes[head].v) {
        t.step('if (*H == NULL || x < (*H)->data)', head === null ? `HT[${h}] is NULL: the chain is empty, so t becomes its **first** node.` : `${x} < ${nodes[head].v} (the first node): t must go **in front**.`, { x, '*H': val(head), t: x }, pic(h, { tn, ptr: { t: tn }, cls: { [tn]: 'new' } }));
        nodes[tn].next = head; HT[h] = tn;
        t.step(['t->next = *H;', '*H = t;', 'return;'], `t->next = old first (${head === null ? 'NULL' : nodes[head].v}), then HT[${h}] = t. Chain ${h} is now ${txt(h)}.`, { x, '*H': x, t: x }, pic(h, { ptr: { t: tn }, cls: { [tn]: 'ok' } }));
        continue;
      }
      t.step('if (*H == NULL || x < (*H)->data)', `${x} ≥ ${nodes[head].v} (the first node): t goes somewhere **after** it. Walk the chain.`, { x, '*H': nodes[head].v, t: x }, pic(h, { tn, ptr: { t: tn }, cls: { [tn]: 'new' } }));
      let p = head, q = null, slot = 0;
      t.step('struct Node *p = *H, *q = NULL;', `p starts on the first node (${nodes[p].v}), q (the node behind p) is NULL.`, { x, p: val(p), q: null }, pic(h, { tn, slot, ptr: { t: tn, p, q }, cls: { [tn]: 'new', [p]: 'hl' } }));
      while (true) {
        if (p !== null && nodes[p].v < x) {
          const old = nodes[p].v;
          q = p; p = nodes[p].next; slot++;
          t.step('while (p && p->data < x)', `${old} < ${x}: keep walking. q = p (${old}), p moves on to ${p === null ? 'NULL' : nodes[p].v}.`, { x, p: val(p), q: val(q) }, pic(h, { tn, slot, ptr: { t: tn, p, q }, cls: { [tn]: 'new', ...(p !== null ? { [p]: 'hl' } : {}) } }));
        } else {
          t.step('while (p && p->data < x)', p === null ? `p is NULL: we reached the end. t goes **after q (${nodes[q].v})**.` : `${nodes[p].v} ≥ ${x}: stop. t goes **between q (${nodes[q].v}) and p (${nodes[p].v})**.`, { x, p: val(p), q: val(q) }, pic(h, { tn, slot, ptr: { t: tn, p, q }, cls: { [tn]: 'new', [q]: 'mark' } }));
          break;
        }
      }
      nodes[tn].next = nodes[q].next;
      t.step('t->next = q->next;', `t->next = q->next (${p === null ? 'NULL' : nodes[p].v}): t now points to the rest of the chain.`, { x, p: val(p), q: val(q) }, pic(h, { tn, slot, ptr: { t: tn, p, q }, cls: { [tn]: 'new', [q]: 'mark' } }));
      nodes[q].next = tn;
      t.step('q->next = t;', `q->next = t: ${x} is linked in. Chain ${h} is now ${txt(h)}, still sorted.`, { x, p: val(p), q: val(q) }, pic(h, { ptr: { t: tn }, cls: { [tn]: 'ok' } }));
    }
    for (let i = 0; i < SIZE; i++) t.print(`${i}:${chain(i).map((x) => ' ' + nodes[x].v).join('')}\n`);
    const h = key % SIZE;
    let p = HT[h];
    t.step('struct Node *p = HT[hash(key)];', `Search **${key}**: hash(${key}) = **${h}**. Only chain HT[${h}] can hold it, so p starts there (${p === null ? 'NULL' : nodes[p].v}).`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: p !== null ? { [p]: 'hl' } : {} }));
    while (true) {
      if (!(p !== null && nodes[p].v <= key)) {
        t.step('while (p && p->data <= key)', p === null ? 'p is NULL: end of the chain.' : `${nodes[p].v} > ${key}: the chain is sorted, so ${key} cannot come later. Stop early.`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: p !== null ? { [p]: 'dim' } : {} }));
        break;
      }
      t.step('while (p && p->data <= key)', `${nodes[p].v} ≤ ${key}: it may still be here, look at this node.`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: { [p]: 'hl' } }));
      if (nodes[p].v === key) {
        t.step('if (p->data == key) return p;', `${nodes[p].v} == ${key}: **found**. Return p.`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: { [p]: 'ok' } }));
        t.print(`search ${key}: found\n`);
        return;
      }
      t.step('if (p->data == key) return p;', `${nodes[p].v} ≠ ${key}.`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: { [p]: 'hl' } }));
      p = nodes[p].next;
      t.step('p = p->next;@2', `p moves on to ${p === null ? 'NULL' : nodes[p].v}.`, { key, p: val(p) }, pic(h, { ptr: { p }, cls: p !== null ? { [p]: 'hl' } : {} }));
    }
    t.step('return NULL;', `**${key} is not in the table**: return NULL.`, { key, p: null }, pic(h, { row: 'bad' }));
    t.print(`search ${key}: not found\n`);
  },
  tips: [
    'Average search time with loading factor λ = n / size: successful **1 + λ/2**, unsuccessful **1 + λ**. With a good hash function that is O(1).',
    'Chaining never gets "full": λ can be bigger than 1. Probing (closed hashing) needs λ < 1, better ≤ 0.5.',
    'A bad hash function (e.g. all keys ending in 0 with x % 10) puts everything in one chain: search becomes **O(n)**.',
    'C++ `unordered_map` / `unordered_set` use chaining inside. LeetCode 705/706 (Design HashSet/HashMap) ask you to write this.',
  ],
});

/* ---------------------------------------------------------------- Hashing: linear probing */
VIS.add({
  id: 'linear-probing', sec: 20, order: 2, cat: 'Hashing', title: 'Linear probing: insert and search',
  intro: 'Closed hashing keeps all keys **inside the array**. If the home cell key % 10 is taken (a collision), try the next cells one by one: (h + i) % 10 for i = 1, 2, 3 … A search follows the same path and stops at an **empty** cell.',
  file: 'linear.c',
  head: '#include <stdio.h>\n#define SIZE 10\n',
  code: `
int hash(int key) { return key % SIZE; }

int probe(int H[], int key) {               // first free cell after home
    int index = hash(key), i = 0;
    while (H[(index + i) % SIZE] != 0)
        i++;
    return (index + i) % SIZE;
}

void Insert(int H[], int key) {
    int index = hash(key);
    if (H[index] != 0)                      // collision
        index = probe(H, key);
    H[index] = key;
}

int Search(int H[], int key) {
    int index = hash(key), i = 0;
    while (H[(index + i) % SIZE] != key) {
        i++;
        if (H[(index + i) % SIZE] == 0 || i == SIZE)   // empty cell: not here
            return -1;
    }
    return (index + i) % SIZE;
}`,
  main: (inp) => `
int main(void) {
    int HT[SIZE] = {0};
    int A[] = {${inp.A.join(', ')}};
    for (int i = 0; i < ${inp.A.length}; i++) Insert(HT, A[i]);

    printf("HT:");
    for (int i = 0; i < SIZE; i++) printf(" %d", HT[i]);
    printf("\\n");
    printf("${inp.key} found at %d\\n", Search(HT, ${inp.key}));
    return 0;
}`,
  input: { A: [26, 30, 45, 23, 25, 43, 74, 19, 29], key: 74 },
  fields: [
    { name: 'A', type: 'array', label: 'Keys to insert (0 = empty, so 1 or more)', min: 1, max: 999, maxLen: 9, distinct: true },
    { name: 'key', type: 'int', label: 'Search key', min: 1, max: 999 },
  ],
  random() {
    const s = new Set(); const n = 5 + Math.floor(Math.random() * 5);
    while (s.size < n) s.add(1 + Math.floor(Math.random() * 99));
    const A = [...s];
    return { A, key: Math.random() < 0.6 ? A[Math.floor(Math.random() * n)] : 1 + Math.floor(Math.random() * 99) };
  },
  trace({ A, key }, t) {
    const SIZE = 10, H = Array(SIZE).fill(0);
    const pic = (o = {}) => {
      const kcls = {};
      A.forEach((_, j) => { if (o.done !== undefined && j < o.done) kcls[j] = 'ok'; });
      if (o.cur !== undefined) kcls[o.cur] = 'hl';
      const v = [t.array(H.map((x) => (x === 0 ? null : x)), { ptr: o.ptr || {}, cls: o.cls || {}, title: 'HT (empty cell = 0)', note: o.note || '' })];
      if (o.cur !== undefined || o.done !== undefined) v.unshift(t.array(A, { cls: kcls, title: 'keys to insert' }));
      return v;
    };
    A.forEach((x, j) => {
      let index = x % SIZE;
      const home = index;
      t.step('int index = hash(key);', `Insert **${x}**: its home cell is hash(${x}) = ${x} % 10 = **${index}**.`, { key: x, index }, pic({ cur: j, done: j, ptr: { index }, cls: { [index]: 'hl' } }));
      if (H[index] === 0) {
        t.step('if (H[index] != 0)', `HT[${index}] is 0 (empty): no collision.`, { key: x, index }, pic({ cur: j, done: j, ptr: { index }, cls: { [index]: 'ok' } }));
      } else {
        t.step('if (H[index] != 0)', `HT[${index}] already holds ${H[index]}: **collision**. Call probe() to find a free cell.`, { key: x, index }, pic({ cur: j, done: j, ptr: { index }, cls: { [index]: 'bad' } }));
        let i = 0;
        t.step('int index = hash(key), i = 0;@1', `probe: start at home ${home} with i = 0.`, { key: x, index: home, i }, pic({ cur: j, done: j, ptr: { index: home }, cls: { [home]: 'hl' } }));
        const seen = {};
        while (H[(home + i) % SIZE] !== 0) {
          const c = (home + i) % SIZE;
          seen[c] = 'bad';
          i++;
          t.step(['while (H[(index + i) % SIZE] != 0)', 'i++;@1'], `HT[${c}] = ${H[c]} is taken: i++ → i = ${i}, next try cell (${home} + ${i}) % 10 = **${(home + i) % SIZE}**.`, { key: x, index: home, i }, pic({ cur: j, done: j, ptr: { index: home, 'index+i': (home + i) % SIZE }, cls: { ...seen, [(home + i) % SIZE]: 'hl' } }));
        }
        index = (home + i) % SIZE;
        t.step(['while (H[(index + i) % SIZE] != 0)', 'return (index + i) % SIZE;@1'], `HT[${index}] is empty: probe returns **${index}** after ${i} extra step${i > 1 ? 's' : ''}.`, { key: x, index: home, i }, pic({ cur: j, done: j, ptr: { index: home, 'index+i': index }, cls: { ...seen, [index]: 'ok' } }));
      }
      H[index] = x;
      t.step('H[index] = key;', `Store ${x} in HT[${index}].`, { key: x, index }, pic({ cur: j, done: j, ptr: { index }, cls: { [index]: 'new' } }));
    });
    t.print(`HT:${H.map((x) => ' ' + x).join('')}\n`);
    const index = key % SIZE;
    let i = 0;
    t.step('int index = hash(key), i = 0;@2', `Search **${key}**: start at its home cell hash(${key}) = **${index}**, i = 0.`, { key, index, i }, pic({ ptr: { index }, cls: { [index]: 'hl' } }));
    const seen = {};
    while (true) {
      const c = (index + i) % SIZE;
      if (H[c] === key) {
        t.step('while (H[(index + i) % SIZE] != key)', `HT[${c}] = ${key}: **found**, leave the loop.`, { key, index, i }, pic({ ptr: { index, 'index+i': c }, cls: { ...seen, [c]: 'ok' } }));
        t.step('return (index + i) % SIZE;@2', `Return (${index} + ${i}) % 10 = **${c}**. It took ${i + 1} comparison${i ? 's' : ''}.`, { key, index, i }, pic({ ptr: { index, 'index+i': c }, cls: { ...seen, [c]: 'ok' } }));
        t.print(`${key} found at ${c}\n`);
        return;
      }
      t.step('while (H[(index + i) % SIZE] != key)', `HT[${c}] = ${H[c] === 0 ? 'empty' : H[c]} is not ${key}: look further.`, { key, index, i }, pic({ ptr: { index, 'index+i': c }, cls: { ...seen, [c]: 'hl' } }));
      seen[c] = 'dim';
      i++;
      const c2 = (index + i) % SIZE;
      if (H[c2] === 0 || i === SIZE) {
        t.step(['i++;@2', 'if (H[(index + i) % SIZE] == 0 || i == SIZE)', 'return -1;'], H[c2] === 0 ? `i = ${i}: HT[${c2}] is **empty**. If ${key} were in the table, insert would have put it here or before, so it is **not there**: return −1.` : `i = ${SIZE}: every cell was checked. Not found: return −1.`, { key, index, i }, pic({ ptr: { index, 'index+i': c2 }, cls: { ...seen, [c2]: 'bad' } }));
        t.print(`${key} found at -1\n`);
        return;
      }
      t.step(['i++;@2', 'if (H[(index + i) % SIZE] == 0 || i == SIZE)'], `i = ${i}: cell ${c2} is not empty, keep going.`, { key, index, i }, pic({ ptr: { index, 'index+i': c2 }, cls: { ...seen, [c2]: 'hl' } }));
    }
  },
  tips: [
    'Average probes: successful **(1/λ)·ln(1/(1−λ))**, unsuccessful **1/(1−λ)**. Keep the loading factor λ ≤ 0.5.',
    '**Primary clustering**: keys pile up in one long run (see cells 3 to 9), and every new collision makes the run longer.',
    'Deleting a key is hard: an empty hole would stop later searches too early. Mark the cell "deleted" (a tombstone) or rehash.',
    'Inserting into a full table makes probe() loop forever: real code stops when i == SIZE or grows the table.',
  ],
});

/* ---------------------------------------------------------------- Graphs: the course graph G (7 vertices) */
{
  const N = 7;
  const GE = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [5, 7]];
  const GN = [
    { id: '1', x: 110, y: 10 }, { id: '4', x: 270, y: 10 }, { id: '2', x: 10, y: 120 }, { id: '3', x: 160, y: 140 },
    { id: '5', x: 290, y: 150 }, { id: '6', x: 400, y: 90 }, { id: '7', x: 390, y: 230 },
  ];
  const ADJ = Array.from({ length: N + 1 }, () => Array(N + 1).fill(0));
  GE.forEach(([a, b]) => { ADJ[a][b] = ADJ[b][a] = 1; });
  const HEAD = '#include <stdio.h>\n#define N 7\n\n// adjacency matrix of G (row/column 0 not used)\nint A[N + 1][N + 1] = {\n' +
    ADJ.map((r) => '    {' + r.join(',') + '}').join(',\n') + '};\n';
  const ek = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const gEdges = GE.map(([u, v]) => ({ u: String(u), v: String(v) }));
  const mtx = (u, v) => {
    const rows = []; for (let i = 1; i <= N; i++) rows.push([i, ...ADJ[i].slice(1)]);
    const ccls = {};
    if (u && v) ccls[`${u - 1},${v}`] = ADJ[u][v] ? 'hl' : 'dim';
    return t => t.table(['A', '1', '2', '3', '4', '5', '6', '7'], rows, { rowHead: true, rcls: u ? { [u - 1]: 'mark' } : {}, ccls, title: 'Adjacency matrix A' });
  };
  const startField = [{ name: 'start', type: 'int', label: 'Start vertex (1 to 7)', min: 1, max: 7 }];
  const rndStart = () => ({ start: 1 + Math.floor(Math.random() * N) });

  /* ---------- BFS */
  VIS.add({
    id: 'bfs', sec: 21, order: 1, cat: 'Graphs', title: 'Breadth First Search (queue)',
    intro: 'BFS is **level order** for graphs. Visit the start vertex and put it in a queue. Then take vertices out of the queue one by one and **explore** each: visit every unvisited neighbour and add it to the queue. The graph is the course graph G, stored as an adjacency matrix.',
    file: 'bfs.c',
    head: HEAD,
    code: `
int Q[N + 1], front = 0, rear = 0;
void enqueue(int x) { Q[rear++] = x; }
int dequeue(void) { return Q[front++]; }
int isEmpty(void) { return front == rear; }

void BFS(int start) {
    int visited[N + 1] = {0};
    front = rear = 0;
    printf("%d ", start);                  // visit
    visited[start] = 1;
    enqueue(start);
    while (!isEmpty()) {
        int u = dequeue();                 // explore u
        for (int v = 1; v <= N; v++)
            if (A[u][v] == 1 && !visited[v]) {
                printf("%d ", v);          // visit v
                visited[v] = 1;
                enqueue(v);
            }
    }
    printf("\\n");
}`,
    main: (inp) => `
int main(void) {
    printf("BFS from ${inp.start}: ");
    BFS(${inp.start});
    return 0;
}`,
    input: { start: 1 },
    fields: startField,
    random: rndStart,
    trace({ start }, t) {
      const visited = Array(N + 1).fill(0), Q = [], tree = {};
      let front = 0, out = [];
      t.print(`BFS from ${start}: `);
      const pic = (o = {}) => {
        const ncls = {};
        for (let i = 1; i <= N; i++) if (visited[i]) ncls[i] = 'ok';
        if (o.u) ncls[o.u] = 'mark';
        if (o.v) ncls[o.v] = o.vcls || 'hl';
        const ecls = { ...tree };
        if (o.u && o.v) ecls[ek(o.u, o.v)] = o.ecls || 'hl';
        const qa = Array(N + 1).fill(null); Q.forEach((x, i) => { qa[i] = x; });
        const qcls = {}; for (let i = 0; i < front; i++) qcls[i] = 'dim';
        return [
          t.graph(GN, gEdges, { ncls, ecls, title: 'Graph G (thick green = BFS tree edges)' }),
          t.array(qa, { ptr: { front, rear: Q.length }, cls: qcls, title: 'Queue Q (grey = already taken out)' }),
          t.array(visited.slice(1), { from: 1, cls: hgFrom1(Object.fromEntries(visited.map((x, i) => [i, x ? 'ok' : ''])), N), title: 'visited[1..7]' }),
          mtx(o.u, o.v)(t),
        ];
      };
      const vars = (o = {}) => ({ start, ...o, front, rear: Q.length });
      t.step(['int visited[N + 1] = {0};', 'front = rear = 0;'], `BFS from **${start}**: nothing is visited yet and the queue is empty.`, vars(), pic());
      visited[start] = 1; Q.push(start); out.push(start); t.print(`${start} `);
      t.step(['printf("%d ", start);', 'visited[start] = 1;', 'enqueue(start);'], `**Visit ${start}**: print it, mark it visited and put it in the queue (it still has to be explored).`, vars(), pic({ v: start, vcls: 'new' }));
      while (true) {
        if (front === Q.length) {
          t.step('while (!isEmpty())', `The queue is empty: every reachable vertex was explored. Order: **${out.join(' ')}**.`, vars(), pic());
          break;
        }
        t.step('while (!isEmpty())', `Queue holds ${Q.slice(front).join(', ')}: not empty, go on.`, vars(), pic());
        const u = Q[front++];
        t.step('int u = dequeue();', `Take **${u}** out of the queue and **explore** it: scan row ${u} of A for neighbours.`, vars({ u }), pic({ u }));
        for (let v = 1; v <= N; v++) {
          if (ADJ[u][v] !== 1) continue;
          if (visited[v]) {
            t.step('if (A[u][v] == 1 && !visited[v])', `A[${u}][${v}] = 1: ${v} is a neighbour, but it is **already visited**. Skip it.`, vars({ u, v }), pic({ u, v, vcls: 'ok', ecls: tree[ek(u, v)] || 'dim' }));
            continue;
          }
          t.step('if (A[u][v] == 1 && !visited[v])', `A[${u}][${v}] = 1 and ${v} is not visited yet: a **new** vertex.`, vars({ u, v }), pic({ u, v }));
          visited[v] = 1; Q.push(v); out.push(v); tree[ek(u, v)] = 'ok'; t.print(`${v} `);
          t.step(['printf("%d ", v);', 'visited[v] = 1;', 'enqueue(v);'], `**Visit ${v}**: print it, mark it visited, add it to the queue. Edge ${u}–${v} joins the BFS tree.`, vars({ u, v }), pic({ u, v, vcls: 'new', ecls: 'ok' }));
        }
      }
      t.print('\n');
      t.step('printf("\\n");', `Done. BFS from ${start}: **${out.join(' ')}**.`, vars(), pic());
    },
    tips: [
      'Time with an adjacency matrix: **O(n²)** (each dequeued vertex scans a whole row). With adjacency lists: **O(n + e)**. Space O(n) for the queue and visited[].',
      'Mark a vertex visited when you **enqueue** it, not when you dequeue it, or the same vertex enters the queue many times.',
      'BFS finds the **shortest path in edges** in an unweighted graph (LeetCode 1091, 127 Word Ladder, 994 Rotting Oranges).',
      'Any start vertex and any neighbour order give a valid BFS; this code takes neighbours in number order because v runs 1 … N.',
    ],
  });

  /* ---------- DFS */
  VIS.add({
    id: 'dfs', sec: 21, order: 2, cat: 'Graphs', title: 'Depth First Search (recursive)',
    intro: 'DFS is **preorder** for graphs: visit a vertex, then at once go deep into its first unvisited neighbour. When a vertex has no unvisited neighbour left, **return** (backtrack) to the vertex that called it. The call stack does the job of the stack.',
    file: 'dfs.c',
    head: HEAD + '\nint visited[N + 1];\n',
    code: `
void DFS(int u) {
    if (visited[u]) return;
    printf("%d ", u);
    visited[u] = 1;
    for (int v = 1; v <= N; v++)
        if (A[u][v] == 1 && !visited[v])
            DFS(v);
}`,
    main: (inp) => `
int main(void) {
    printf("DFS from ${inp.start}: ");
    DFS(${inp.start});
    printf("\\n");
    return 0;
}`,
    input: { start: 1 },
    fields: startField,
    random: rndStart,
    trace({ start }, t) {
      const visited = Array(N + 1).fill(0), tree = {}, out = [], frames = [], done = [];
      t.print(`DFS from ${start}: `);
      const pic = (o = {}) => {
        const ncls = {};
        for (let i = 1; i <= N; i++) if (visited[i]) ncls[i] = 'ok';
        frames.forEach((f) => { ncls[f.u] = 'ok'; });
        if (frames.length) ncls[frames[frames.length - 1].u] = 'mark';
        if (o.v) ncls[o.v] = o.vcls || 'hl';
        const ecls = { ...tree };
        if (o.e) ecls[ek(o.e[0], o.e[1])] = o.ecls || 'hl';
        return [
          t.graph(GN, gEdges, { ncls, ecls, title: 'Graph G (purple = vertex running now, green edges = DFS tree)' }),
          t.calls(frames.map((f) => `DFS(${f.u})${f.v ? `  v = ${f.v}` : ''}`), { done: done.slice() }),
          t.array(visited.slice(1), { from: 1, cls: hgFrom1(Object.fromEntries(visited.map((x, i) => [i, x ? 'ok' : ''])), N), title: 'visited[1..7]' }),
        ];
      };
      const vars = (u, v) => ({ u, v: v ?? '?' });
      const dfs = (u, parent) => {
        frames.push({ u, v: 0 });
        visited[u] = 1; out.push(u); t.print(`${u} `);
        t.step(['if (visited[u]) return;', 'printf("%d ", u);', 'visited[u] = 1;'], `DFS(${u}): ${u} is not visited yet, so **visit it**: print ${u} and mark it.${parent ? ` DFS(${parent}) waits below.` : ''}`, vars(u), pic());
        const f = frames[frames.length - 1];
        for (let v = 1; v <= N; v++) {
          if (ADJ[u][v] !== 1) continue;
          f.v = v;
          if (visited[v]) {
            t.step('if (A[u][v] == 1 && !visited[v])', `${v} is a neighbour of ${u}, but it is **already visited**: skip.`, vars(u, v), pic({ e: [u, v], ecls: tree[ek(u, v)] || 'dim' }));
            continue;
          }
          t.step(['if (A[u][v] == 1 && !visited[v])', 'DFS(v);'], `${v} is a new neighbour: **go deep** with DFS(${v}). DFS(${u}) stops here and remembers v = ${v}.`, vars(u, v), pic({ v, e: [u, v] }));
          tree[ek(u, v)] = 'ok';
          dfs(v, u);
          t.step('DFS(v);', `Back in DFS(${u}) after DFS(${v}) finished. Continue with the next v.`, vars(u, v), pic());
        }
        f.v = N + 1;
        t.step('for (int v = 1; v <= N; v++)', `v = ${N + 1} > N: all neighbours of ${u} are done. **Return**${parent ? ` to DFS(${parent})` : ''}.`, vars(u, N + 1), pic());
        frames.pop(); done.push(`DFS(${u}) ✓`);
      };
      dfs(start, 0);
      t.print('\n');
    },
    tips: [
      'Time: **O(n²)** with an adjacency matrix, **O(n + e)** with adjacency lists. Space O(n): visited[] plus the call stack (deep on a long path).',
      'Mark visited **before** the recursive calls, or two vertices call each other forever (Bari hit this bug in the demo).',
      'The extra `&& !visited[v]` test only saves useless calls: `if (visited[u]) return;` would stop them anyway.',
      'Interview uses: connected components / islands (LeetCode 200), cycle detection, topological sort (207, 210), path finding.',
    ],
  });
}

/* ---------------------------------------------------------------- Graphs: minimum cost spanning trees (weighted graph W) */
{
  const N = 7, E = 9, I = 32767;
  const WE = [[1, 2], [1, 6], [2, 3], [2, 7], [3, 4], [4, 5], [4, 7], [5, 6], [5, 7]];   // edge order of kruskal.c
  const WN = [
    { id: '1', x: 60, y: 10 }, { id: '2', x: 230, y: 10 }, { id: '3', x: 340, y: 90 }, { id: '4', x: 300, y: 210 },
    { id: '5', x: 140, y: 220 }, { id: '6', x: 10, y: 130 }, { id: '7', x: 215, y: 120 },
  ];
  const ek = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const wEdges = (W) => WE.map(([u, v], j) => ({ u: String(u), v: String(v), w: W[j] }));
  const wField = [{ name: 'W', type: 'array', label: 'Costs of 1–2, 1–6, 2–3, 2–7, 3–4, 4–5, 4–7, 5–6, 5–7', min: 1, max: 99, minLen: 9, maxLen: 9 }];
  const wRandom = () => ({ W: WE.map(() => 1 + Math.floor(Math.random() * (Math.random() < 0.3 ? 9 : 40))) });
  const wDefault = { W: [25, 5, 12, 10, 8, 16, 14, 20, 18] };
  const inf = (x) => (x === I ? '∞' : x);

  /* ---------- Prim */
  VIS.add({
    id: 'prim', sec: 21, order: 3, cat: 'Graphs', title: "Prim's minimum cost spanning tree",
    intro: "Prim grows **one tree**. Start with the cheapest edge of the whole graph. Then, n − 2 times, add the cheapest edge that joins a tree vertex to a vertex outside. `near[j]` remembers, for every outside vertex j, the tree vertex nearest to it (0 = j is already in the tree).",
    file: 'prim.c',
    head: '#include <stdio.h>\n#define I 32767                            // infinity\n#define N 7\n\nint cost[N + 1][N + 1];                    // filled in main\n',
    code: `
int near[N + 1], t[2][N - 1];

int Prim(void) {
    int u = 0, v = 0, min = I, total;
    // 1. minimum cost edge in the upper triangle
    for (int i = 1; i <= N; i++) {
        near[i] = I;
        for (int j = i; j <= N; j++)
            if (cost[i][j] < min) { min = cost[i][j]; u = i; v = j; }
    }
    t[0][0] = u; t[1][0] = v;
    near[u] = near[v] = 0;                 // u and v are in the tree
    total = min;
    // 2. initialise near[]: closer of u, v
    for (int i = 1; i <= N; i++)
        if (near[i] != 0)
            near[i] = cost[i][u] < cost[i][v] ? u : v;
    // 3. repeat for the remaining n-2 edges
    for (int i = 1; i < N - 1; i++) {
        int k = 0;
        min = I;
        for (int j = 1; j <= N; j++)
            if (near[j] != 0 && cost[j][near[j]] < min) { k = j; min = cost[j][near[j]]; }
        t[0][i] = k; t[1][i] = near[k];
        total += min;
        near[k] = 0;
        for (int j = 1; j <= N; j++)       // update near[] using new vertex k
            if (near[j] != 0 && cost[j][k] < cost[j][near[j]])
                near[j] = k;
    }
    return total;
}`,
    main: (inp) => `
int main(void) {
    int eu[] = {1, 1, 2, 2, 3, 4, 4, 5, 5}, ev[] = {2, 6, 3, 7, 4, 5, 7, 6, 7};
    int w[] = {${inp.W.join(', ')}};
    for (int i = 0; i <= N; i++)
        for (int j = 0; j <= N; j++) cost[i][j] = I;
    for (int e = 0; e < 9; e++) cost[eu[e]][ev[e]] = cost[ev[e]][eu[e]] = w[e];

    int total = Prim();
    for (int i = 0; i < N - 1; i++)
        printf("(%d, %d) cost %d\\n", t[0][i], t[1][i], cost[t[0][i]][t[1][i]]);
    printf("total = %d\\n", total);
    return 0;
}`,
    input: wDefault,
    fields: wField,
    random: wRandom,
    trace({ W }, t) {
      const cost = Array.from({ length: N + 1 }, () => Array(N + 1).fill(I));
      WE.forEach(([a, b], j) => { cost[a][b] = cost[b][a] = W[j]; });
      const near = Array(N + 1).fill(undefined), T = [Array(N - 1).fill(null), Array(N - 1).fill(null)];
      const treeE = {};
      let u = 0, v = 0, min = I, total, k;
      const pic = (o = {}) => {
        const ncls = {};
        for (let j = 1; j <= N; j++) if (near[j] === 0) ncls[j] = 'ok';
        Object.assign(ncls, o.ncls || {});
        const ecls = { ...treeE, ...(o.ecls || {}) };
        const ncl = {};
        for (let j = 1; j <= N; j++) if (near[j] === 0) ncl[j] = 'ok';
        Object.assign(ncl, o.nearCls || {});
        return [
          t.graph(WN, wEdges(W), { ncls, ecls, title: 'Graph (green = tree, yellow = looked at now)' }),
          t.array(near.slice(1).map((x) => (x === undefined ? null : inf(x))), { from: 1, cls: hgFrom1(ncl, N), title: 'near[1..7] (0 = in the tree, ∞ = I)' }),
          t.table(['t', '0', '1', '2', '3', '4', '5'], [['t[0]', ...T[0]], ['t[1]', ...T[1]]], { rowHead: true, ccls: o.tcls || {}, title: 't: the selected edges' }),
        ];
      };
      const vars = (o) => ({ ...o, min: inf(min), total: total ?? '?' });
      t.step('int u = 0, v = 0, min = I, total;', 'Step 1: find the **cheapest edge** of the whole graph. min starts at I (∞). Only the upper triangle (j ≥ i) is scanned: the matrix is symmetric.', vars({ u, v }), pic());
      for (let i = 1; i <= N; i++) {
        near[i] = I;
        for (let j = i; j <= N; j++) {
          if (cost[i][j] < min) {
            const old = min;
            min = cost[i][j]; u = i; v = j;
            t.step(['near[i] = I;', 'if (cost[i][j] < min)'], `cost[${i}][${j}] = ${min} < ${inf(old)}: new cheapest edge **${i}–${j}**. (near[${i}] = ∞ on the way.)`, vars({ i, j, u, v }), pic({ ecls: { [ek(i, j)]: 'hl' } }));
          }
        }
      }
      T[0][0] = u; T[1][0] = v; near[u] = near[v] = 0; total = min;
      t.step(['t[0][0] = u; t[1][0] = v;', 'near[u] = near[v] = 0;', 'total = min;'], `The cheapest edge is **${u}–${v}** (cost ${min}). It is the first tree edge; near[${u}] = near[${v}] = 0 marks both as in the tree.`, vars({ u, v }), pic({ ecls: { [ek(u, v)]: 'ok' }, tcls: { '0,1': 'new', '1,1': 'new' } }));
      Object.assign(treeE, { [ek(u, v)]: 'ok' });
      for (let i = 1; i <= N; i++) {
        if (near[i] === 0) continue;
        near[i] = cost[i][u] < cost[i][v] ? u : v;
        const cu = inf(cost[i][u]), cv = inf(cost[i][v]);
        t.step('near[i] = cost[i][u] < cost[i][v] ? u : v;', `Vertex ${i}: cost to ${u} is ${cu}, cost to ${v} is ${cv}. ${cost[i][u] < cost[i][v] ? `${u} is nearer` : cu === cv ? `not smaller, so take ${v}` : `${v} is nearer`}: near[${i}] = **${near[i]}**.`, vars({ i, u, v }), pic({ ncls: { [i]: 'hl' }, nearCls: { [i]: 'hl' } }));
      }
      for (let i = 1; i < N - 1; i++) {
        k = 0; min = I;
        t.step(['int k = 0;', 'min = I;'], `Edge ${i + 1} of ${N - 1}: look at every vertex outside the tree and its edge to near[j]. Keep the cheapest.`, vars({ i, k }), pic());
        for (let j = 1; j <= N; j++) {
          if (near[j] === 0) continue;
          const c = cost[j][near[j]], old = min;
          if (c < min) { k = j; min = c; }
          t.step('if (near[j] != 0 && cost[j][near[j]] < min)', c < old ? `j = ${j}: edge ${j}–${near[j]} costs ${c} < ${inf(old)}: best so far, **k = ${j}**.` : `j = ${j}: edge ${j}–${near[j]} costs ${inf(c)}, not < ${inf(old)}.`, vars({ i, j, k }), pic({ ncls: { [j]: 'hl', ...(k ? { [k]: 'mark' } : {}) }, ecls: near[j] !== I && c !== I ? { [ek(j, near[j])]: 'hl' } : {} }));
        }
        T[0][i] = k; T[1][i] = near[k]; total += min;
        treeE[ek(k, near[k])] = 'ok';
        const nk = near[k];
        near[k] = 0;
        t.step(['t[0][i] = k; t[1][i] = near[k];', 'total += min;', 'near[k] = 0;'], `Take edge **${k}–${nk}** (cost ${min}). ${k} joins the tree: near[${k}] = 0. total = ${total}.`, vars({ i, k }), pic({ ncls: { [k]: 'new' }, tcls: { [`0,${i + 1}`]: 'new', [`1,${i + 1}`]: 'new' } }));
        for (let j = 1; j <= N; j++) {
          if (near[j] === 0) continue;
          const old = near[j];
          if (cost[j][k] < cost[j][old]) {
            near[j] = k;
            t.step(['if (near[j] != 0 && cost[j][k] < cost[j][near[j]])', 'near[j] = k;'], `j = ${j}: edge ${j}–${k} costs ${cost[j][k]} < ${inf(cost[j][old])} (to ${old === I ? '∞' : old}): the new vertex is nearer, **near[${j}] = ${k}**.`, vars({ i, j, k }), pic({ ncls: { [j]: 'hl' }, nearCls: { [j]: 'new' }, ecls: { [ek(j, k)]: 'hl' } }));
          } else {
            t.step('if (near[j] != 0 && cost[j][k] < cost[j][near[j]])', `j = ${j}: cost to ${k} is ${inf(cost[j][k])}, not < ${inf(cost[j][old])} (to near ${inf(old)}). near[${j}] stays.`, vars({ i, j, k }), pic({ ncls: { [j]: 'hl' }, nearCls: { [j]: 'hl' } }));
          }
        }
      }
      t.step('return total;', `All ${N - 1} edges are chosen: the minimum cost spanning tree costs **${total}**.`, vars({ k }), pic());
      for (let i = 0; i < N - 1; i++) t.print(`(${T[0][i]}, ${T[1][i]}) cost ${cost[T[0][i]][T[1][i]]}\n`);
      t.print(`total = ${total}\n`);
    },
    tips: [
      'Time of this version: **Θ(n²)** (n rounds, each scans all n vertices). Good for dense graphs and an adjacency matrix.',
      'With an adjacency list and a min-heap (`priority_queue`), Prim takes **O(e log n)**: the interview version (LeetCode 1584).',
      "Classic bug (Bari's demo): forgetting `if (near[i] != 0)` in the near[] loops, so tree vertices get picked again.",
      'Prim needs a **connected** graph; otherwise it only spans the component of the first edge.',
    ],
  });

  /* ---------- Kruskal */
  VIS.add({
    id: 'kruskal', sec: 21, order: 4, cat: 'Graphs', title: "Kruskal's MST with union-find",
    intro: 'Kruskal takes edges from **cheapest to most expensive** and keeps an edge unless it closes a **cycle**. To test for a cycle fast it keeps disjoint sets in one array `set[]`: a root holds −(size), every other vertex holds its parent. Edge u–v makes a cycle exactly when Find(u) == Find(v).',
    file: 'kruskal.c',
    head: '#include <stdio.h>\n#define I 32767\n#define N 7                                  // vertices\n#define E 9                                  // edges\n\n' +
      'int edges[3][E] = {{1, 1, 2, 2, 3, 4, 4, 5, 5},\n                   {2, 6, 3, 7, 4, 5, 7, 6, 7},\n                   {0}};          // costs (row 2) are filled in main\n',
    code: `
int set[N + 1] = {-1, -1, -1, -1, -1, -1, -1, -1};
int included[E] = {0};
int t[2][N - 1];

void Union(int u, int v) {                   // u, v are roots
    if (set[u] < set[v]) {                   // u's set is bigger
        set[u] += set[v];
        set[v] = u;
    } else {
        set[v] += set[u];
        set[u] = v;
    }
}

int Find(int u) {                            // with collapsing
    int x = u;
    while (set[x] > 0) x = set[x];           // go up to the root
    while (u != x) {                         // point the path to the root
        int next = set[u];
        set[u] = x;
        u = next;
    }
    return x;
}

int Kruskal(void) {
    int i = 0, total = 0;
    while (i < N - 1) {
        int min = I, u = 0, v = 0, k = 0;
        for (int j = 0; j < E; j++)          // cheapest unused edge
            if (!included[j] && edges[2][j] < min) {
                min = edges[2][j]; u = edges[0][j]; v = edges[1][j]; k = j;
            }
        included[k] = 1;
        int ru = Find(u), rv = Find(v);
        if (ru != rv) {                      // different sets: no cycle
            t[0][i] = u; t[1][i] = v; i++;
            total += min;
            Union(ru, rv);
            printf("take (%d, %d) cost %d\\n", u, v, min);
        } else {
            printf("skip (%d, %d) cost %d: cycle\\n", u, v, min);
        }
    }
    return total;
}`,
    main: (inp) => `
int main(void) {
    int w[] = {${inp.W.join(', ')}};
    for (int j = 0; j < E; j++) edges[2][j] = w[j];
    printf("total = %d\\n", Kruskal());
    return 0;
}`,
    input: wDefault,
    fields: wField,
    random: wRandom,
    trace({ W }, t) {
      const set = Array(N + 1).fill(-1), included = Array(E).fill(0), status = Array(E).fill('');
      const sorted = WE.map((_, j) => j).sort((a, b) => W[a] - W[b] || a - b);
      let i = 0, total = 0;
      const pic = (o = {}) => {
        const ecls = {};
        WE.forEach(([a, b], j) => { if (status[j] === 'take') ecls[ek(a, b)] = 'ok'; else if (status[j] === 'cycle') ecls[ek(a, b)] = 'bad'; });
        if (o.k !== undefined) ecls[ek(WE[o.k][0], WE[o.k][1])] = o.kcls || 'hl';
        const ncls = { ...(o.ncls || {}) };
        const scls = {};
        for (let x = 1; x <= N; x++) if (set[x] < 0) scls[x] = 'mark';
        (o.path || []).forEach((x) => { scls[x] = 'hl'; });
        (o.changed || []).forEach((x) => { scls[x] = 'new'; });
        const rows = sorted.map((j) => [j, WE[j][0], WE[j][1], W[j], included[j], status[j] === 'take' ? 'taken' : status[j] === 'cycle' ? 'cycle: skip' : '']);
        const rcls = {};
        sorted.forEach((j, r) => { if (status[j] === 'take') rcls[r] = 'ok'; else if (status[j] === 'cycle') rcls[r] = 'bad'; if (j === o.k) rcls[r] = 'hl'; });
        return [
          t.graph(WN, wEdges(W), { ncls, ecls, title: 'Graph (green = taken, red = skipped: cycle)' }),
          t.array(set.slice(1), { from: 1, cls: hgFrom1(scls, N), title: 'set[1..7] (negative = root, −size; positive = parent)' }),
          t.table(['j', 'u', 'v', 'cost', 'included', ''], rows, { rcls, title: 'edges, shown sorted by cost' }),
        ];
      };
      const find = (u0) => {
        const path = [u0]; let x = u0;
        while (set[x] > 0) { x = set[x]; path.push(x); }
        const changed = []; let u = u0;
        while (u !== x) { const next = set[u]; if (set[u] !== x) changed.push(u); set[u] = x; u = next; }
        return { x, path, changed };
      };
      while (true) {
        if (!(i < N - 1)) break;
        let min = I, u = 0, v = 0, k = 0;
        for (let j = 0; j < E; j++) if (!included[j] && W[j] < min) { min = W[j]; u = WE[j][0]; v = WE[j][1]; k = j; }
        t.step(['while (i < N - 1)', 'for (int j = 0; j < E; j++)', 'min = edges[2][j]; u = edges[0][j]; v = edges[1][j]; k = j;'], `i = ${i} edges taken, need ${N - 1}. Scan all edges that are not included: the cheapest is **j = ${k}: ${u}–${v}, cost ${min}**.`, { i, k, u, v, min, total }, pic({ k, ncls: { [u]: 'hl', [v]: 'hl' } }));
        included[k] = 1;
        const before = set.slice();
        const fu = find(u), fv = find(v);
        const ru = fu.x, rv = fv.x;
        const pathTxt = (f) => (f.path.length > 1 ? f.path.join(' → ') : `${f.x} (a root)`);
        const changed = [...fu.changed, ...fv.changed];
        t.step(['included[k] = 1;', 'int ru = Find(u), rv = Find(v);', 'while (set[x] > 0) x = set[x];'], `included[${k}] = 1. Find(${u}): ${pathTxt(fu)}, root **${ru}**. Find(${v}): ${pathTxt(fv)}, root **${rv}**.${changed.length ? ` Collapsing: ${changed.map((x) => `set[${x}] = ${set[x]} (was ${before[x]})`).join(', ')}.` : ''}`, { i, k, u, v, min, ru, rv, total }, pic({ k, ncls: { [u]: 'hl', [v]: 'hl' }, path: [...fu.path, ...fv.path], changed }));
        if (ru !== rv) {
          t.step('if (ru != rv)', `Roots ${ru} ≠ ${rv}: ${u} and ${v} are in **different sets**, so the edge makes no cycle. Take it.`, { i, k, u, v, min, ru, rv, total }, pic({ k, ncls: { [u]: 'hl', [v]: 'hl' } }));
          status[k] = 'take'; i++; total += min;
          const bigger = set[ru] < set[rv];
          const sr = set[ru], sv = set[rv];
          if (bigger) { set[ru] += set[rv]; set[rv] = ru; } else { set[rv] += set[ru]; set[ru] = rv; }
          const par = bigger ? ru : rv, ch = bigger ? rv : ru;
          t.step(['t[0][i] = u; t[1][i] = v; i++;', 'total += min;', 'Union(ru, rv);', bigger ? 'set[v] = u;' : 'set[u] = v;'], `Store ${u}–${v} in t, total = ${total}. Union(${ru}, ${rv}): set[${ru}] = ${sr}, set[${rv}] = ${sv}, ${bigger ? `${ru} has the bigger set` : sr === sv ? 'same size, so the code makes the second root the parent' : `${rv} has the bigger set`}: **${ch} goes under ${par}**, set[${par}] = ${set[par]}.`, { i, k, u, v, min, ru, rv, total }, pic({ k, kcls: 'ok', changed: [ru, rv] }));
          t.print(`take (${u}, ${v}) cost ${min}\n`);
          t.step('printf("take (%d, %d) cost %d\\n", u, v, min);', `Print it. ${i} of ${N - 1} edges taken.`, { i, k, u, v, min, ru, rv, total }, pic());
        } else {
          status[k] = 'cycle';
          t.print(`skip (${u}, ${v}) cost ${min}: cycle\n`);
          t.step(['if (ru != rv)', 'printf("skip (%d, %d) cost %d: cycle\\n", u, v, min);'], `Both roots are **${ru}**: ${u} and ${v} are already connected. Taking ${u}–${v} would close a **cycle**: skip it (it stays included, so it is never looked at again).`, { i, k, u, v, min, ru, rv, total }, pic({ k, kcls: 'bad', ncls: { [u]: 'bad', [v]: 'bad' } }));
        }
      }
      t.step(['while (i < N - 1)', 'return total;'], `i = ${N - 1}: the tree has n − 1 = ${N - 1} edges. Minimum cost = **${total}**.`, { i, total }, pic());
      t.print(`total = ${total}\n`);
    },
    tips: [
      'Time: picking the minimum by scanning all edges is Θ(n·e) (Bari: O(n²)); with a min-heap or sorting first it is **O(e log e)**.',
      'Weighted union + collapsing find make each set operation almost O(1) (inverse Ackermann α(n)).',
      'Kruskal works on a non-connected graph too: it then gives a minimum spanning **forest**. Prim cannot.',
      'Union-Find interview problems: LeetCode 684 (Redundant Connection), 547 (Number of Provinces), 1584 (Min Cost to Connect All Points).',
    ],
  });
}
