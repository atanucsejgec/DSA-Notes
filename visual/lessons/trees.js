/* 🎬 Visual lessons: trees, BST, AVL, heaps (sections 14, 15, 16, 17, 18). Format: see assets/visual-core.js */

(function () {
  'use strict';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const distinctKeys = (n, lo = 1, hi = 99) => { const s = new Set(); while (s.size < n) s.add(rnd(lo, hi)); return [...s]; };

  // ---------- binary tree from a level-order list (-1 = no child), same loop as build() in the C program ----------
  const TREE_HEAD = '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { struct Node *lchild; int data; struct Node *rchild; };\n';
  const BUILD_C = `
struct Node *newNode(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x; t->lchild = t->rchild = NULL;
    return t;
}

/* build from a level-order list (-1 = no child), same loop as create() but no scanf */
struct Node *build(const int A[], int n) {
    struct Node *Q[100]; int f = 0, r = 0, k = 0;
    struct Node *root = newNode(A[k++]);
    Q[r++] = root;
    while (f < r && k < n) {
        struct Node *p = Q[f++];
        if (k < n && A[k] != -1) { p->lchild = newNode(A[k]); Q[r++] = p->lchild; } k++;
        if (k < n && A[k] != -1) { p->rchild = newNode(A[k]); Q[r++] = p->rchild; } k++;
    }
    return root;
}`;
  function buildTree(A) {
    const nodes = {}, Q = [];
    const mk = (x) => { const id = 'n' + x; nodes[id] = { v: x, l: null, r: null }; return id; };
    let f = 0, k = 0;
    const root = mk(A[k++]);
    Q.push(root);
    while (f < Q.length && k < A.length) {
      const p = Q[f++];
      if (k < A.length && A[k] !== -1) { nodes[p].l = mk(A[k]); Q.push(nodes[p].l); } k++;
      if (k < A.length && A[k] !== -1) { nodes[p].r = mk(A[k]); Q.push(nodes[p].r); } k++;
    }
    return { nodes, root };
  }
  const levelField = { name: 'A', type: 'array', label: 'Tree in level order (-1 = no child)', min: -1, max: 99, maxLen: 13 };
  function validateLevel({ A }) {
    if (A[0] === -1) return 'The first number is the root: it cannot be -1.';
    if (A.some((x) => x === 0)) return 'Use -1 for "no child" and keys from 1 to 99.';
    const keys = A.filter((x) => x !== -1);
    if (new Set(keys).size !== keys.length) return 'Keys must be different (no repeated numbers).';
    return '';
  }
  function randomLevel() {
    const n = rnd(6, 12), keys = distinctKeys(n);
    return { A: keys.map((x, i) => (i > 0 && Math.random() < 0.25 ? -1 : x)) };
  }
  const levelMain = (fn) => (inp) => `${BUILD_C}

int main(void) {
    int A[] = {${inp.A.join(', ')}};
    struct Node *root = build(A, ${inp.A.length});
    ${fn}(root);
    return 0;
}`;

  // ================================================================ iterative preorder
  VIS.add({
    id: 'iterative-preorder', sec: 14, order: 1, cat: 'Trees', title: 'Preorder traversal without recursion (stack)',
    intro: 'Recursion keeps the "where do I go back to" nodes on the call stack. Here we keep them on **our own stack**: visit a node, push it, go left. When we fall off (t is NULL), pop a node and go to its **right** child.',
    file: 'iterative.c',
    head: TREE_HEAD + `#include <stdint.h>

/* a stack of intptr_t (big enough to hold an address) */
intptr_t st[100]; int top = -1;
void push(intptr_t x) { st[++top] = x; }
intptr_t pop(void)    { return st[top--]; }
int empty(void)       { return top == -1; }
`,
    code: `
void iPreorder(struct Node *t) {
    while (t || !empty()) {
        if (t) {
            printf("%d ", t->data);
            push((intptr_t)t);
            t = t->lchild;
        } else {
            t = (struct Node *)pop();
            t = t->rchild;
        }
    }
    printf("\\n");
}`,
    main: levelMain('iPreorder'),
    input: { A: [8, 3, 5, 4, 9, -1, 2, -1, -1, -1, 6, 7, -1] },
    fields: [levelField],
    validate: validateLevel,
    random: randomLevel,
    trace({ A }, t) {
      const { nodes, root } = buildTree(A);
      const st = [], done = new Set();
      let p = root;
      const name = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const pic = (extra = {}) => {
        const cls = {};
        done.forEach((id) => { cls[id] = 'ok'; });
        if (p !== null) cls[p] = 'hl';
        Object.assign(cls, extra);
        return [t.tree(nodes, root, { ptr: { t: p }, cls, title: 'Tree (green = printed)' }),
          t.stack(st.map((id) => nodes[id].v), { keys: st, title: 'Stack (nodes to come back to)' })];
      };
      const vars = () => ({ t: name(p), top: st.length - 1 });
      while (true) {
        const go = p !== null || st.length > 0;
        t.step('while (t || !empty())', p !== null ? `t is on **${name(p)}**: keep going.` : go ? `t is NULL but the stack is not empty: come back to a saved node.` : '**t is NULL and the stack is empty**: every node was visited.', vars(), pic());
        if (!go) break;
        if (p !== null) {
          done.add(p); st.push(p);
          t.print(nodes[p].v + ' ');
          t.step(['if (t) {', 'printf("%d ", t->data);', 'push((intptr_t)t);'], `Preorder visits the node **first**: print **${name(p)}**, then push it so we can reach its right side later.`, vars(), pic());
          const was = p; p = nodes[p].l;
          t.step('t = t->lchild;', p !== null ? `Go to the left child of ${name(was)}: **${name(p)}**.` : `${name(was)} has no left child: t becomes **NULL**.`, vars(), pic());
        } else {
          p = st.pop();
          t.step(['} else {', 't = (struct Node *)pop();'], `Pop **${name(p)}**: its left side is finished.`, vars(), pic({ [p]: 'mark' }));
          const was = p; p = nodes[p].r;
          t.step('t = t->rchild;', p !== null ? `Now do the right subtree of ${name(was)}: t = **${name(p)}**.` : `${name(was)} has no right child: t = NULL, so the next pass pops again.`, vars(), pic());
        }
      }
      t.print('\n');
      t.step('printf("\\n");', `Done. Preorder = **root, left, right**: ${[...done].map(name).join(' ')}.`, vars(), pic());
    },
    tips: [
      'Time **O(n)**: each node is pushed once and popped once. Extra space = the stack = **O(height)**.',
      'For **inorder**, move the `printf` from the push branch to the pop branch (print when you come back).',
      'LeetCode 144 (Preorder), 94 (Inorder), 145 (Postorder) all ask for the iterative version in interviews.',
    ],
  });

  // ================================================================ level order
  VIS.add({
    id: 'level-order', sec: 14, order: 2, cat: 'Trees', title: 'Level order traversal (queue)',
    intro: 'Level order prints the tree **level by level, left to right**. A **queue** keeps the nodes whose children are still to be printed: take one from the front, print and add its left and right children at the rear.',
    file: 'levelorder.c',
    head: TREE_HEAD,
    code: `
void levelorder(struct Node *root) {
    struct Node *Q[100];           // simple array queue of node pointers
    int front = 0, rear = 0;
    printf("%d ", root->data);
    Q[rear++] = root;
    while (front != rear) {
        struct Node *p = Q[front++];
        if (p->lchild) { printf("%d ", p->lchild->data); Q[rear++] = p->lchild; }
        if (p->rchild) { printf("%d ", p->rchild->data); Q[rear++] = p->rchild; }
    }
    printf("\\n");
}`,
    main: levelMain('levelorder'),
    input: { A: [8, 3, 5, 4, 9, -1, 2, -1, -1, -1, 6, 7, -1] },
    fields: [levelField],
    validate: validateLevel,
    random: randomLevel,
    trace({ A }, t) {
      const { nodes, root } = buildTree(A);
      const Q = [], done = new Set();
      let front = 0, p = null;
      const name = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const pic = (extra = {}) => {
        const cls = {}, qcls = {};
        done.forEach((id) => { cls[id] = 'ok'; });
        if (p !== null) cls[p] = 'hl';
        Object.assign(cls, extra);
        for (let i = 0; i < front; i++) qcls[i] = 'dim';
        return [t.tree(nodes, root, { ptr: { p }, cls, title: 'Tree (green = printed)' }),
          t.array([...Q.map((id) => nodes[id].v), null], { keys: [...Q, 'end'], ptr: { front, rear: Q.length }, cls: qcls, title: 'Queue Q (node values; grey = already taken out)' })];
      };
      const vars = () => ({ p: name(p), front, rear: Q.length });
      done.add(root); t.print(nodes[root].v + ' ');
      t.step(['int front = 0, rear = 0;', 'printf("%d ", root->data);'], `Start with an empty queue and print the root **${name(root)}**.`, vars(), pic());
      Q.push(root);
      t.step('Q[rear++] = root;', `Put the root in the queue: its children are printed when it comes out.`, vars(), pic());
      while (true) {
        t.step('while (front != rear)', front !== Q.length ? `front = ${front}, rear = ${Q.length}: the queue is not empty.` : `front = rear = ${front}: the **queue is empty**, all levels are printed.`, vars(), pic());
        if (front === Q.length) break;
        p = Q[front++];
        t.step('struct Node *p = Q[front++];', `Take **${name(p)}** from the front of the queue.`, vars(), pic());
        for (const side of ['l', 'r']) {
          const c = nodes[p][side], line = side === 'l' ? 'if (p->lchild)' : 'if (p->rchild)';
          const word = side === 'l' ? 'left' : 'right';
          if (c !== null) {
            done.add(c); Q.push(c); t.print(nodes[c].v + ' ');
            t.step(line, `${name(p)} has a ${word} child **${name(c)}**: print it and add it at the rear.`, vars(), pic({ [c]: 'new' }));
          } else {
            t.step(line, `${name(p)} has no ${word} child.`, vars(), pic());
          }
        }
      }
      p = null; t.print('\n');
      t.step('printf("\\n");', `Done: the nodes come out **level by level**, left to right.`, vars(), pic());
    },
    tips: [
      'Time **O(n)**; extra space = the widest level, up to about **n/2** for a complete tree.',
      'The same queue loop is used to **create** a tree from input (section 14) and is BFS on a graph (section 21).',
      'LeetCode 102 (level order, one list per level: process `size = rear − front` nodes per round), 199 (right side view).',
    ],
  });
})();

(function () {
  'use strict';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const distinctKeys = (n, lo = 1, hi = 99) => { const s = new Set(); while (s.size < n) s.add(rnd(lo, hi)); return [...s]; };
  const inorder = (nodes, id, out = []) => { if (id !== null) { inorder(nodes, nodes[id].l, out); out.push(nodes[id].v); inorder(nodes, nodes[id].r, out); } return out; };
  const preorder = (nodes, id, out = []) => { if (id !== null) { out.push(nodes[id].v); preorder(nodes, nodes[id].l, out); preorder(nodes, nodes[id].r, out); } return out; };

  // ================================================================ BST insert (iterative)
  VIS.add({
    id: 'bst-insert', sec: 15, order: 1, cat: 'BST', title: 'BST insert (loop with the tail pointer r)',
    intro: 'To insert a key, search for it: smaller goes left, bigger goes right. The search ends at NULL, which is exactly where the key belongs. The pointer **r** follows one step behind **t**, so when t becomes NULL, r is the parent of the new node.',
    file: 'bst.c',
    head: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    struct Node *lchild;\n    int data;\n    struct Node *rchild;\n} *root = NULL;\n',
    code: `
void Insert(int key) {
    struct Node *t = root, *r = NULL, *p;
    if (root == NULL) {                       // first key becomes the root
        p = (struct Node *)malloc(sizeof(struct Node));
        p->data = key;
        p->lchild = p->rchild = NULL;
        root = p;
        return;
    }
    while (t != NULL) {
        r = t;                                // r trails one step behind t
        if (key < t->data)      t = t->lchild;
        else if (key > t->data) t = t->rchild;
        else return;                          // duplicate: ignore
    }
    p = (struct Node *)malloc(sizeof(struct Node));
    p->data = key;
    p->lchild = p->rchild = NULL;
    if (key < r->data) r->lchild = p;
    else               r->rchild = p;
}

void Inorder(struct Node *p) {
    if (p) {
        Inorder(p->lchild);
        printf("%d ", p->data);
        Inorder(p->rchild);
    }
}`,
    main: (inp) => `
int main(void) {
    int keys[] = {${inp.A.join(', ')}};
    for (int i = 0; i < ${inp.A.length}; i++)
        Insert(keys[i]);
    Inorder(root);
    printf("\\n");
    return 0;
}`,
    input: { A: [9, 15, 5, 20, 16, 8, 12, 3, 6] },
    fields: [{ name: 'A', type: 'array', label: 'Keys to insert (in this order)', min: 1, max: 99, maxLen: 10 }],
    random() {
      const A = distinctKeys(rnd(5, 9));
      if (Math.random() < 0.4) A.push(A[rnd(0, A.length - 1)]);   // a duplicate, ignored
      if (Math.random() < 0.2) A.sort((a, b) => a - b);            // sorted input: a chain
      return { A };
    },
    trace({ A }, t) {
      const nodes = {};
      let root = null;
      const name = (id) => (id === null || id === undefined ? 'NULL' : String(nodes[id].v));
      const pic = (ptr = {}, cls = {}, title = '') => [t.tree(nodes, root, { ptr, cls, title: title || 'BST' })];
      A.forEach((key, idx) => {
        const vars = (tt, r) => ({ key, t: name(tt), r: name(r) });
        const title = `Insert(${key}), key ${idx + 1} of ${A.length}`;
        if (root === null) {
          nodes['n' + key] = { v: key, l: null, r: null }; root = 'n' + key;
          t.step(['if (root == NULL)', 'root = p;', 'return;@1'], `The tree is empty: the first key **${key}** becomes the root.`, { key }, pic({ root }, { [root]: 'new' }, title));
          return;
        }
        let tt = root, r = null;
        t.step('struct Node *t = root', `Insert **${key}**: start at the root (${name(root)}) with t; r = NULL.`, vars(tt, r), pic({ t: tt }, { [tt]: 'hl' }, title));
        let dup = false;
        while (tt !== null) {
          r = tt;
          const v = nodes[tt].v;
          if (key < v) {
            tt = nodes[tt].l;
            t.step(['while (t != NULL)', 'r = t;', 'if (key < t->data)'], `${key} < ${v}: go **left**. r stays on ${v}, t moves to ${name(tt)}.`, vars(tt, r), pic({ t: tt, r }, { [r]: 'hl' }, title));
          } else if (key > v) {
            tt = nodes[tt].r;
            t.step(['while (t != NULL)', 'r = t;', 'else if (key > t->data)'], `${key} > ${v}: go **right**. r stays on ${v}, t moves to ${name(tt)}.`, vars(tt, r), pic({ t: tt, r }, { [r]: 'hl' }, title));
          } else {
            t.step(['while (t != NULL)', 'r = t;', 'else return;'], `${key} == ${v}: the key is **already in the tree**. A BST has no duplicates: return.`, vars(tt, r), pic({ t: tt }, { [tt]: 'bad' }, title));
            dup = true; break;
          }
        }
        if (dup) return;
        const id = 'n' + key;
        nodes[id] = { v: key, l: null, r: null };
        t.step(['while (t != NULL)', 'p = (struct Node *)malloc@2'], `t is NULL: this empty place is where **${key}** belongs. Make a new node p for it.`, vars(tt, r), pic({ r }, { [r]: 'hl' }, title));
        if (key < nodes[r].v) {
          nodes[r].l = id;
          t.step(['if (key < r->data)', 'r->lchild = p;'], `${key} < ${nodes[r].v}: p becomes the **left child** of r.`, vars(tt, r), pic({ r, p: id }, { [id]: 'new' }, title));
        } else {
          nodes[r].r = id;
          t.step(['if (key < r->data)', 'else               r->rchild = p;'], `${key} > ${nodes[r].v}: p becomes the **right child** of r.`, vars(tt, r), pic({ r, p: id }, { [id]: 'new' }, title));
        }
      });
      const ino = inorder(nodes, root);
      t.print(ino.join(' ') + ' \n');
      const all = {}; Object.keys(nodes).forEach((id) => { all[id] = 'ok'; });
      t.step('printf("%d ", p->data);', `main calls Inorder(root): it prints **${ino.join(' ')}**. The inorder of a BST is always **sorted**.`, {}, pic({}, all, 'Final BST'));
    },
    tips: [
      'Time **O(h)** per insert: O(log n) when the tree is balanced, but **O(n)** if the keys come sorted (the tree becomes a chain). Try `10 20 30 40 50`.',
      'Without the trailing pointer `r` you reach NULL and no longer know the parent. The recursive version returns the new subtree root instead.',
      'Classic mistake (Bari\'s bug in the video): forgetting `root = p;` for the first key, so the tree stays empty.',
      'LeetCode 701 (Insert into a BST), 700 (Search in a BST).',
    ],
  });

  // ================================================================ BST delete (recursive, with heights)
  VIS.add({
    id: 'bst-delete', sec: 15, order: 2, cat: 'BST', title: 'BST delete (inorder predecessor / successor)',
    intro: 'A leaf is simply freed. A node with children is **not** removed: its key is replaced by its **inorder predecessor** (largest key on the left) or **successor** (smallest key on the right), and then that key is deleted from the subtree. The course picks the side with the **greater height**.',
    file: 'bst_delete.c',
    head: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    struct Node *lchild;\n    int data;\n    struct Node *rchild;\n};\n',
    code: `
int Height(struct Node *p) {
    if (p == NULL) return 0;
    int x = Height(p->lchild), y = Height(p->rchild);
    return x > y ? x + 1 : y + 1;
}
struct Node *InPre(struct Node *p) {          // rightmost node of a subtree
    while (p && p->rchild) p = p->rchild;
    return p;
}
struct Node *InSucc(struct Node *p) {         // leftmost node of a subtree
    while (p && p->lchild) p = p->lchild;
    return p;
}

struct Node *Delete(struct Node *p, int key) {
    struct Node *q;
    if (p == NULL) return NULL;               // key not in tree
    if (key < p->data)      p->lchild = Delete(p->lchild, key);
    else if (key > p->data) p->rchild = Delete(p->rchild, key);
    else {                                    // found the node
        if (p->lchild == NULL && p->rchild == NULL) {   // leaf
            free(p);
            return NULL;
        }
        if (Height(p->lchild) > Height(p->rchild)) {
            q = InPre(p->lchild);             // copy predecessor, delete it from left
            p->data = q->data;
            p->lchild = Delete(p->lchild, q->data);
        } else {
            q = InSucc(p->rchild);            // copy successor, delete it from right
            p->data = q->data;
            p->rchild = Delete(p->rchild, q->data);
        }
    }
    return p;
}`,
    main: (inp) => `
struct Node *RInsert(struct Node *p, int key) {
    if (p == NULL) {
        struct Node *t = (struct Node *)malloc(sizeof(struct Node));
        t->data = key;
        t->lchild = t->rchild = NULL;
        return t;
    }
    if (key < p->data)      p->lchild = RInsert(p->lchild, key);
    else if (key > p->data) p->rchild = RInsert(p->rchild, key);
    return p;
}
void Preorder(struct Node *p) {
    if (p) { printf("%d ", p->data); Preorder(p->lchild); Preorder(p->rchild); }
}

int main(void) {
    struct Node *root = NULL;
    int keys[] = {${inp.A.join(', ')}};
    for (int i = 0; i < ${inp.A.length}; i++) root = RInsert(root, keys[i]);
    printf("pre before: "); Preorder(root); printf("\\n");
    root = Delete(root, ${inp.key});
    printf("pre after : "); Preorder(root); printf("\\n");
    return 0;
}`,
    input: { A: [50, 30, 70, 20, 40, 60, 80, 35, 45], key: 50 },
    fields: [
      { name: 'A', type: 'array', label: 'Keys (inserted in this order)', min: 1, max: 99, maxLen: 10, distinct: true },
      { name: 'key', type: 'int', label: 'Key to delete', min: 1, max: 99 },
    ],
    random() {
      const A = distinctKeys(rnd(5, 10));
      return { A, key: Math.random() < 0.85 ? A[rnd(0, Math.min(3, A.length - 1))] : rnd(1, 99) };
    },
    trace({ A, key: delKey }, t) {
      const nodes = {};
      let root = null;
      const ins = (p, k) => { if (p === null) { nodes['n' + k] = { v: k, l: null, r: null }; return 'n' + k; } if (k < nodes[p].v) nodes[p].l = ins(nodes[p].l, k); else if (k > nodes[p].v) nodes[p].r = ins(nodes[p].r, k); return p; };
      A.forEach((k) => { root = ins(root, k); });
      const H = (p) => (p === null ? 0 : 1 + Math.max(H(nodes[p].l), H(nodes[p].r)));
      const name = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      t.print('pre before: ' + preorder(nodes, root).join(' ') + ' \n');
      const frames = [];
      const freed = {};
      const pic = (ptr = {}, cls = {}, tag = {}) => {
        const c = {}; Object.keys(freed).forEach((id) => { c[id] = 'bad'; });
        const tg = {}; Object.keys(freed).forEach((id) => { tg[id] = 'freed'; });
        return [t.tree(nodes, root, { ptr, cls: { ...c, ...cls }, tag: { ...tg, ...tag }, title: `Delete ${delKey}` }), t.calls(frames)];
      };
      const del = (p, key) => {
        frames.push(`Delete(${name(p)}, ${key})`);
        const vars = (q) => ({ p: name(p), key, ...(q !== undefined ? { q: name(q) } : {}) });
        let res;
        if (p === null) {
          t.step('if (p == NULL) return NULL;', `p is NULL: **${key} is not in the tree**. Return NULL (nothing changes).`, vars(), pic());
          frames.pop(); return null;
        }
        const v = nodes[p].v;
        if (key < v || key > v) {
          const side = key < v ? 'l' : 'r', word = key < v ? 'left' : 'right';
          const line = key < v ? 'if (key < p->data)      p->lchild' : 'else if (key > p->data) p->rchild';
          t.step(['if (p == NULL) return NULL;', line], `p = ${v}. ${key} ${key < v ? '<' : '>'} ${v}: the key can only be in the **${word}** subtree. Call Delete on it.`, vars(), pic({ p }, { [p]: 'hl' }));
          const child = nodes[p][side];
          const got = del(child, key);
          nodes[p][side] = got;
          if (child !== null && got !== child) delete freed[child];
          t.step([line, 'return p;@3'], `Back in Delete(${v}): store the returned subtree (${name(got)}) as the ${word} child, then return p (${v}).`, vars(), pic({ p }, { [p]: 'hl' }));
          res = p;
        } else {
          t.step(['if (p == NULL) return NULL;', '// found the node'], `p = ${v} **is the key**: found the node to delete.`, vars(), pic({ p }, { [p]: 'bad' }));
          const n = nodes[p];
          if (n.l === null && n.r === null) {
            t.step('if (p->lchild == NULL && p->rchild == NULL)', `${v} is a **leaf**: it can simply be removed.`, vars(), pic({ p }, { [p]: 'bad' }));
            freed[p] = 1;
            t.step(['free(p);', 'return NULL;@2'], `free(p) and return NULL: the parent will store NULL in its link.`, vars(), pic({ p }));
            frames.pop(); return null;
          }
          t.step('if (p->lchild == NULL && p->rchild == NULL)', `${v} has a child, so it cannot just be removed (its subtree would be lost).`, vars(), pic({ p }, { [p]: 'bad' }));
          const hl = H(n.l), hr = H(n.r);
          const left = hl > hr;
          t.step('if (Height(p->lchild) > Height(p->rchild))', `Height(left) = ${hl}, Height(right) = ${hr}. ${left ? `${hl} > ${hr}: the left side is taller, take the **inorder predecessor**.` : `${hl} is not > ${hr}: take the **inorder successor** from the right.`}`, { ...vars(), 'Height(left)': hl, 'Height(right)': hr }, pic({ p }, { [p]: 'bad' }));
          let q = left ? n.l : n.r;
          const path = [q];
          while (left ? nodes[q].r !== null : nodes[q].l !== null) { q = left ? nodes[q].r : nodes[q].l; path.push(q); }
          const pc = {}; path.forEach((id) => { pc[id] = 'hl'; }); pc[q] = 'mark'; pc[p] = 'bad';
          t.step(left ? ['q = InPre(p->lchild);', 'while (p && p->rchild)'] : ['q = InSucc(p->rchild);', 'while (p && p->lchild)'],
            left ? `InPre: go to the left child, then **right as far as possible**: ${path.map(name).join(' → ')}. q = **${name(q)}**, the largest key smaller than ${v}.`
              : `InSucc: go to the right child, then **left as far as possible**: ${path.map(name).join(' → ')}. q = **${name(q)}**, the smallest key bigger than ${v}.`, vars(q), pic({ p, q }, pc));
          const old = n.v; n.v = nodes[q].v;
          t.step(left ? 'p->data = q->data;@1' : 'p->data = q->data;@2', `Copy ${nodes[q].v} into p: **${nodes[q].v} replaces ${old}**. The order stays correct. Now ${nodes[q].v} is in the tree twice.`, vars(q), pic({ p, q }, { [p]: 'new', [q]: 'mark' }));
          const line = left ? 'p->lchild = Delete(p->lchild, q->data);' : 'p->rchild = Delete(p->rchild, q->data);';
          const side = left ? 'l' : 'r';
          t.step(line, `Delete the old ${nodes[q].v} from the ${left ? 'left' : 'right'} subtree (it has at most one child, so this is easy).`, vars(q), pic({ p, q }, { [p]: 'new', [q]: 'mark' }));
          const child = n[side];
          const got = del(child, nodes[q].v);
          n[side] = got;
          if (got !== child) delete freed[child];
          t.step([line, 'return p;@3'], `Back in Delete(${n.v}): store the returned subtree (${name(got)}), then return p.`, vars(), pic({ p }, { [p]: 'new' }));
          res = p;
        }
        frames.pop();
        return res;
      };
      root = del(root, delKey);
      const pre = preorder(nodes, root);
      t.print('pre after : ' + pre.join(' ') + (pre.length ? ' ' : '') + '\n');
      t.step('return p;@3', root === null ? 'The tree is now **empty**.' : `Done. main stores the result in root. Preorder now: **${pre.join(' ')}**.`, {}, pic());
    },
    tips: [
      'Time **O(h)** to find the node and its predecessor/successor. (Calling `Height()` makes this version O(n); the textbook way is "always successor".)',
      'A two-child node is never freed: only its **key** changes. The node really freed is a leaf further down (the cascade).',
      'Always write `root = Delete(root, key);`: if the root itself is removed, the old pointer dangles.',
      'LeetCode 450 (Delete Node in a BST).',
    ],
  });
})();

(function () {
  'use strict';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const distinctKeys = (n, lo = 1, hi = 99) => { const s = new Set(); while (s.size < n) s.add(rnd(lo, hi)); return [...s]; };

  // ================================================================ AVL insert with rotations
  VIS.add({
    id: 'avl-insert', sec: 16, order: 1, cat: 'AVL', title: 'AVL insert with LL, LR, RR, RL rotations',
    intro: 'Insert like a BST (recursively), then on the way back up update each node\'s **height** and **balance factor** (height left − height right). The first node with bf = **+2 or −2** is fixed by a rotation; the sign of its child\'s bf says which one (LL, LR, RR or RL).',
    file: 'avl.c',
    head: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    struct Node *lchild;
    int data;
    int height;              /* leaf has height 1 (course convention) */
    struct Node *rchild;
} *root = NULL;

int NodeHeight(struct Node *p) {
    int hl = (p && p->lchild) ? p->lchild->height : 0;
    int hr = (p && p->rchild) ? p->rchild->height : 0;
    return hl > hr ? hl + 1 : hr + 1;
}

int BalanceFactor(struct Node *p) {
    int hl = (p && p->lchild) ? p->lchild->height : 0;
    int hr = (p && p->rchild) ? p->rchild->height : 0;
    return hl - hr;
}
`,
    code: `
struct Node *LLRotation(struct Node *p) {
    struct Node *pl = p->lchild;
    struct Node *plr = pl->rchild;
    pl->rchild = p;
    p->lchild = plr;
    p->height = NodeHeight(p);
    pl->height = NodeHeight(pl);
    if (root == p) root = pl;
    printf("  LL rotation at %d\\n", p->data);
    return pl;
}

struct Node *RRRotation(struct Node *p) {
    struct Node *pr = p->rchild;
    struct Node *prl = pr->lchild;
    pr->lchild = p;
    p->rchild = prl;
    p->height = NodeHeight(p);
    pr->height = NodeHeight(pr);
    if (root == p) root = pr;
    printf("  RR rotation at %d\\n", p->data);
    return pr;
}

struct Node *LRRotation(struct Node *p) {
    struct Node *pl = p->lchild;
    struct Node *plr = pl->rchild;
    pl->rchild = plr->lchild;
    p->lchild = plr->rchild;
    plr->lchild = pl;
    plr->rchild = p;
    pl->height = NodeHeight(pl);
    p->height = NodeHeight(p);
    plr->height = NodeHeight(plr);
    if (root == p) root = plr;
    printf("  LR rotation at %d\\n", p->data);
    return plr;
}

struct Node *RLRotation(struct Node *p) {
    struct Node *pr = p->rchild;
    struct Node *prl = pr->lchild;
    pr->lchild = prl->rchild;
    p->rchild = prl->lchild;
    prl->rchild = pr;
    prl->lchild = p;
    pr->height = NodeHeight(pr);
    p->height = NodeHeight(p);
    prl->height = NodeHeight(prl);
    if (root == p) root = prl;
    printf("  RL rotation at %d\\n", p->data);
    return prl;
}

struct Node *RInsert(struct Node *p, int key) {
    if (p == NULL) {
        struct Node *t = malloc(sizeof(struct Node));
        t->data = key;
        t->height = 1;
        t->lchild = t->rchild = NULL;
        return t;
    }
    if (key < p->data)
        p->lchild = RInsert(p->lchild, key);
    else if (key > p->data)
        p->rchild = RInsert(p->rchild, key);

    p->height = NodeHeight(p);

    if (BalanceFactor(p) == 2 && BalanceFactor(p->lchild) == 1)
        return LLRotation(p);
    else if (BalanceFactor(p) == 2 && BalanceFactor(p->lchild) == -1)
        return LRRotation(p);
    else if (BalanceFactor(p) == -2 && BalanceFactor(p->rchild) == -1)
        return RRRotation(p);
    else if (BalanceFactor(p) == -2 && BalanceFactor(p->rchild) == 1)
        return RLRotation(p);
    return p;
}`,
    main: (inp) => `
void Preorder(struct Node *p) {
    if (p) { printf("%d ", p->data); Preorder(p->lchild); Preorder(p->rchild); }
}

int main(void) {
    int keys[] = {${inp.A.join(', ')}};
    for (int i = 0; i < ${inp.A.length}; i++) {
        printf("insert %d\\n", keys[i]);
        root = RInsert(root, keys[i]);
    }
    printf("Preorder: "); Preorder(root); printf("\\n");
    printf("Root = %d, height = %d\\n", root->data, root->height);
    return 0;
}`,
    input: { A: [40, 20, 10, 25, 30, 22, 50] },
    fields: [{ name: 'A', type: 'array', label: 'Keys to insert (in this order)', min: 1, max: 99, maxLen: 8, distinct: true }],
    random() {
      const A = distinctKeys(rnd(4, 8));
      if (Math.random() < 0.25) A.sort((a, b) => (Math.random() < 0.5 ? a - b : b - a));   // sorted: many rotations
      return { A };
    },
    trace({ A }, t) {
      const nodes = {}, h = {};
      const hOf = (id) => (id === null ? 0 : h[id]);
      const NodeHeight = (id) => Math.max(hOf(nodes[id].l), hOf(nodes[id].r)) + 1;
      const BF = (id) => (id === null ? 0 : hOf(nodes[id].l) - hOf(nodes[id].r));
      const name = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      let root = null, frames = [], title = '';
      // view: sub = {par, side, to} hangs `to` where p was (what the caller will store when the rotation returns)
      const pic = (ptr = {}, cls = {}, sub = null) => {
        let ns = nodes, rt = root;
        if (sub) {
          ns = JSON.parse(JSON.stringify(nodes));
          if (sub.par === null) rt = sub.to; else ns[sub.par][sub.side] = sub.to;
        }
        const tag = {}, c = {};
        const walk = (id) => { if (id === null) return; tag[id] = `h${h[id]} bf${BF(id) > 0 ? '+' : ''}${BF(id)}`; if (Math.abs(BF(id)) > 1) c[id] = 'bad'; walk(ns[id].l); walk(ns[id].r); };
        walk(rt);
        return [t.tree(ns, rt, { ptr, cls: { ...c, ...cls }, tag, title }), t.calls(frames)];
      };
      const parentOf = (x) => { for (const id in nodes) { if (nodes[id].l === x) return [id, 'l']; if (nodes[id].r === x) return [id, 'r']; } return [null, null]; };
      const reachable = (x) => { let y = root; const k = nodes[x].v; while (y !== null && y !== x) y = k < nodes[y].v ? nodes[y].l : nodes[y].r; return y === x; };

      function rotate(kind, p) {
        const [par, side] = reachable(p) ? parentOf(p) : [null, null];
        const n = nodes[p];
        const L = kind[0] === 'L';
        const a = L ? n.l : n.r;                       // pl or pr
        const an = L ? 'pl' : 'pr';
        let b = L ? nodes[a].r : nodes[a].l;           // plr or prl
        const bn = L ? 'plr' : 'prl';
        const atop = kind === 'LL' || kind === 'RR';
        const nth = { LL: 1, RR: 1, LR: 2, RL: 2 }[kind];
        const vars = () => ({ p: name(p), [an]: name(a), [bn]: name(b) });
        t.step([`struct Node *${an} = p->${L ? 'lchild' : 'rchild'};@${nth}`, `struct Node *${bn} = ${an}->${L ? 'rchild' : 'lchild'};@${nth}`],
          `**${kind}Rotation(${name(p)})**: ${an} = ${name(a)} (the ${L ? 'left' : 'right'} child), ${bn} = ${name(b)} (its ${L ? 'right' : 'left'} child).`, vars(), pic({ p, [an]: a, [bn]: b }, { [p]: 'bad', [a]: 'hl', ...(b !== null ? { [b]: 'mark' } : {}) }));
        let top;
        if (atop) {
          if (L) { n.l = nodes[a].r; nodes[a].r = p; } else { n.r = nodes[a].l; nodes[a].l = p; }
          // course order: pl->rchild = p; p->lchild = plr;  (same result)
          top = a;
          t.step(L ? ['pl->rchild = p;', 'p->lchild = plr;'] : ['pr->lchild = p;', 'p->rchild = prl;'],
            `${name(p)} comes **down** to the ${L ? 'right' : 'left'} of ${name(a)}, and ${name(b)} moves over to be ${name(p)}'s ${L ? 'left' : 'right'} child. ${name(a)} is now on top (the picture already hangs it where ${name(p)} was). Heights are fixed in the next step.`, vars(), pic({ p, [an]: a }, { [a]: 'mark' }, { par, side, to: top }));
          h[p] = NodeHeight(p); h[a] = NodeHeight(a);
          t.step(['p->height = NodeHeight(p);@' + (L ? 1 : 2), `${an}->height = NodeHeight(${an});@${nth}`],
            `New heights, **lower node first**: ${name(p)} = ${h[p]}, then ${name(a)} = ${h[a]}.`, vars(), pic({ p, [an]: a }, { [a]: 'mark' }, { par, side, to: top }));
        } else {
          const bb = nodes[b];
          if (L) { nodes[a].r = bb.l; n.l = bb.r; bb.l = a; bb.r = p; } else { nodes[a].l = bb.r; n.r = bb.l; bb.r = a; bb.l = p; }
          top = b;
          t.step(L ? ['pl->rchild = plr->lchild;', 'p->lchild = plr->rchild;', 'plr->lchild = pl;', 'plr->rchild = p;'] : ['pr->lchild = prl->rchild;', 'p->rchild = prl->lchild;', 'prl->rchild = pr;', 'prl->lchild = p;'],
            `Double rotation: **${name(b)} goes up two levels** and takes ${name(a)} and ${name(p)} as its children; ${name(b)}'s old children are given to them. (The picture already hangs ${name(b)} where ${name(p)} was.) Heights are fixed in the next step.`, vars(), pic({ p, [an]: a, [bn]: b }, { [b]: 'mark' }, { par, side, to: top }));
          h[a] = NodeHeight(a); h[p] = NodeHeight(p); h[b] = NodeHeight(b);
          t.step([`${an}->height = NodeHeight(${an});@${nth}`, 'p->height = NodeHeight(p);@' + (L ? 3 : 4), `${bn}->height = NodeHeight(${bn});`],
            `New heights: ${name(a)} = ${h[a]}, ${name(p)} = ${h[p]}, then the new top ${name(b)} = ${h[b]}.`, vars(), pic({ p, [an]: a, [bn]: b }, { [b]: 'mark' }, { par, side, to: top }));
        }
        const wasRoot = root === p;
        if (wasRoot) root = top;
        t.print(`  ${kind} rotation at ${n.v}\n`);
        t.step([`if (root == p) root = ${atop ? an : bn};`, `printf("  ${kind} rotation`, `return ${atop ? an : bn};`],
          `${wasRoot ? `${name(p)} was the root, so **root = ${name(top)}**. ` : ''}Print "${kind} rotation at ${n.v}" and return ${name(top)}, the new top of this subtree. Every bf is now −1, 0 or +1 here.`, vars(), pic({ p }, { [top]: 'ok' }, wasRoot ? null : { par, side, to: top }));
        return top;
      }

      function ins(p, key) {
        frames.push(`RInsert(${name(p)}, ${key})`);
        if (p === null) {
          const id = 'n' + key;
          nodes[id] = { v: key, l: null, r: null }; h[id] = 1;
          t.step(['if (p == NULL) {', 't->height = 1;', 'return t;'], `Empty place found: make a **new leaf ${key}** with height 1 and return it to the caller, which links it.`, { p: 'NULL', key }, pic());
          frames.pop(); return id;
        }
        const v = nodes[p].v, L = key < v;
        const callLine = L ? 'p->lchild = RInsert(p->lchild, key);' : 'p->rchild = RInsert(p->rchild, key);';
        t.step(L ? ['if (key < p->data)', callLine] : ['else if (key > p->data)', callLine], `At ${v}: ${key} ${L ? '<' : '>'} ${v}, insert into the **${L ? 'left' : 'right'}** subtree.`, { p: v, key }, pic({ p }, { [p]: 'hl' }));
        const child = ins(L ? nodes[p].l : nodes[p].r, key);
        if (L) nodes[p].l = child; else nodes[p].r = child;
        h[p] = NodeHeight(p);
        const bf = BF(p);
        let kind = null;
        if (bf === 2 && BF(nodes[p].l) === 1) kind = 'LL';
        else if (bf === 2 && BF(nodes[p].l) === -1) kind = 'LR';
        else if (bf === -2 && BF(nodes[p].r) === -1) kind = 'RR';
        else if (bf === -2 && BF(nodes[p].r) === 1) kind = 'RL';
        const vars = { p: v, key, 'p->height': h[p], bf };
        const isNew = child === 'n' + key ? { [child]: 'new' } : {};
        if (!kind) {
          t.step([callLine, 'p->height = NodeHeight(p);@5', 'return p;'], `Back at ${v}: link the child (${name(child)}), height = ${h[p]}, bf = ${bf}. That is within −1..+1: **balanced**, return p.`, vars, pic({ p }, { [p]: 'hl', ...isNew }));
          frames.pop(); return p;
        }
        const cb = kind[0] === 'L' ? BF(nodes[p].l) : BF(nodes[p].r);
        const condLine = { LL: 'BalanceFactor(p->lchild) == 1)', LR: 'BalanceFactor(p->lchild) == -1)', RR: 'BalanceFactor(p->rchild) == -1)', RL: 'BalanceFactor(p->rchild) == 1)' }[kind];
        t.step([callLine, 'p->height = NodeHeight(p);@5', condLine, `return ${kind}Rotation(p);`],
          `Back at ${v}: height = ${h[p]}, **bf = ${bf}**: unbalanced! Its ${kind[0] === 'L' ? 'left' : 'right'} child has bf ${cb > 0 ? '+' : ''}${cb}, so the new key is on the **${kind[0] === 'L' ? 'left' : 'right'}-${kind[1] === 'L' ? 'left' : 'right'}** side: **${kind} rotation**.`, vars, pic({ p }, { [p]: 'bad', ...isNew }));
        const top = rotate(kind, p);
        frames.pop();
        return top;
      }

      A.forEach((key, i) => {
        title = `Insert ${key} (key ${i + 1} of ${A.length}) · tag = height, balance factor`;
        t.print(`insert ${key}\n`);
        root = ins(root, key);
      });
      const pre = [];
      const walk = (id) => { if (id !== null) { pre.push(nodes[id].v); walk(nodes[id].l); walk(nodes[id].r); } };
      walk(root);
      t.print(`Preorder: ${pre.join(' ')} \nRoot = ${nodes[root].v}, height = ${h[root]}\n`);
      title = 'Final AVL tree · tag = height, balance factor';
      t.step('return p;', `All keys inserted. Root = **${nodes[root].v}**, height ${h[root]} for ${A.length} keys: the tree stays **balanced**.`, {}, pic());
    },
    tips: [
      'Insert is **O(log n)**: down the height once, up once; each rotation changes only a few pointers, **O(1)**.',
      'The rotation is done at the **first** node with bf ±2 on the way up (the lowest one). After it, the ancestors are balanced again.',
      'LL / RR are single rotations; LR / RL are double rotations (the grandchild goes up two levels).',
      'Update heights **bottom-up**: the node that went down first, the new top last.',
    ],
  });
})();

(function () {
  'use strict';
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const PRINT_C = `
void Print(int H[], int n) {
    for (int i = 1; i <= n; i++) printf("%d ", H[i]);
    printf("\\n");
}`;
  // the same heap twice: the array H[0..] (index 0 unused) and the tree of H[1..m]; ids = keys of the elements
  function heapViews(t, H, keys, m, o = {}) {
    const nodes = {}, tag = {}, tcls = {}, ptr = {};
    for (let p = 1; p <= m; p++) {
      nodes[keys[p]] = { v: H[p], l: 2 * p <= m ? keys[2 * p] : null, r: 2 * p + 1 <= m ? keys[2 * p + 1] : null };
      tag[keys[p]] = `[${p}]`;
    }
    const acls = { 0: 'dim', ...(o.acls || {}) };
    Object.entries(o.acls || {}).forEach(([p, c]) => { if (+p >= 1 && +p <= m) tcls[keys[p]] = c; });
    Object.entries(o.ptr || {}).forEach(([name, p]) => { if (p >= 1 && p <= m) ptr[name] = keys[p]; });
    return [
      t.tree(nodes, m ? keys[1] : null, { ptr, cls: tcls, tag, title: o.ttitle || `Heap as a tree: H[1..${m}] (tag = index)` }),
      t.array(H.map((x, p) => (p === 0 ? null : x)), { keys, ptr: o.ptr || {}, cls: acls, title: o.atitle || 'Array H (index 0 unused)' }),
    ];
  }

  // ================================================================ create a max heap by inserting one by one
  VIS.add({
    id: 'heap-create', sec: 18, order: 1, cat: 'Heap', title: 'Create a max heap (insert one by one)',
    intro: 'A max heap is a complete binary tree stored in an array: the children of H[i] are H[2i] and H[2i+1], the parent is H[i/2], and every parent is ≥ its children. To insert, put the key at the end and move it **up** while it is bigger than its parent. Doing that for H[2], H[3], … turns the whole array into a heap in place.',
    file: 'create.c',
    head: '#include <stdio.h>\n',
    code: `
void Insert(int H[], int n) {   /* H[1..n-1] is a heap, add H[n] */
    int i = n, temp = H[n];
    while (i > 1 && temp > H[i / 2]) {
        H[i] = H[i / 2];
        i = i / 2;
    }
    H[i] = temp;
}

void CreateHeap(int H[], int n) {
    for (int k = 2; k <= n; k++)    /* H[1] alone is already a heap */
        Insert(H, k);
}`,
    main: (inp) => `${PRINT_C}

int main(void) {
    int H[] = {0, ${inp.A.join(', ')}};
    int n = ${inp.A.length};
    CreateHeap(H, n);
    printf("heap: ");
    Print(H, n);
    return 0;
}`,
    input: { A: [10, 20, 30, 25, 5, 40, 35] },
    fields: [{ name: 'A', type: 'array', label: 'Array H[1..n]', min: 1, max: 99, minLen: 2, maxLen: 9 }],
    random() { return { A: Array.from({ length: rnd(5, 9) }, () => rnd(1, 60)) }; },
    trace({ A }, t) {
      const H = [0, ...A], keys = ['x0', ...A.map((_, p) => 'e' + (p + 1))], n = A.length;
      let holes = 0;
      const pic = (m, o = {}) => {
        const acls = {};
        for (let p = m + 1; p <= n; p++) acls[p] = 'dim';
        return heapViews(t, H, keys, m, { ...o, acls: { ...acls, ...(o.acls || {}) }, atitle: `Array H: H[1..${m}] is the heap, grey = still waiting` });
      };
      t.step('void CreateHeap', `H[1] = ${H[1]} alone is already a heap. Now insert H[2], H[3], … one by one, **in the same array**.`, { n }, pic(1));
      for (let k = 2; k <= n; k++) {
        t.step(['for (int k = 2; k <= n; k++)', 'Insert(H, k);'], `k = ${k}: H[1..${k - 1}] is a heap; add **H[${k}] = ${H[k]}** to it.`, { k }, pic(k - 1, { acls: { [k]: 'new' } }));
        let i = k; const temp = H[k], tkey = keys[k];
        t.step('int i = n, temp = H[n];', `Inside Insert(H, ${k}): copy the new key to **temp = ${temp}**; i = ${k} is its place for now.`, { k, i, temp }, pic(k, { ptr: { i }, acls: { [i]: 'new' } }));
        while (true) {
          const par = Math.floor(i / 2);
          if (i > 1 && temp > H[par]) {
            t.step('while (i > 1 && temp > H[i / 2])', `Parent of [${i}] is [${par}] = ${H[par]}. ${temp} > ${H[par]}: the parent is smaller, it must **move down**.`, { k, i, 'i/2': par, temp }, pic(k, { ptr: { i, 'i/2': par }, acls: { [par]: 'bad', [i]: 'hl' } }));
            H[i] = H[par]; keys[i] = keys[par]; keys[par] = 'hole' + (holes++);
            t.step(['H[i] = H[i / 2];', 'i = i / 2;'], `Copy ${H[i]} down to [${i}], and go up: **i = ${par}**. (H[${par}] still holds the old ${H[par]}; it will be overwritten.)`, { k, i: par, temp }, pic(k, { ptr: { i: par }, acls: { [par]: 'dim', [i]: 'ok' } }));
            i = par;
          } else {
            t.step('while (i > 1 && temp > H[i / 2])', i === 1 ? `i = 1: we reached the **root**, stop.` : `Parent of [${i}] is [${par}] = ${H[par]}. ${temp} is not > ${H[par]}: **stop here**.`, { k, i, ...(i > 1 ? { 'i/2': par } : {}), temp }, pic(k, { ptr: i > 1 ? { i, 'i/2': par } : { i }, acls: i > 1 ? { [par]: 'ok', [i]: 'hl' } : { [i]: 'hl' } }));
            break;
          }
        }
        H[i] = temp; keys[i] = tkey;
        t.step('H[i] = temp;', `Write **${temp}** at [${i}]. H[1..${k}] is a max heap again.`, { k, i, temp }, pic(k, { ptr: { i }, acls: { [i]: 'new' } }));
      }
      t.print('heap: ' + H.slice(1).join(' ') + ' \n');
      t.step('for (int k = 2; k <= n; k++)', `k = ${n + 1} > n: all inserted. The heap: **${H.slice(1).join(' ')}**. The root H[1] = ${H[1]} is the **maximum**.`, {}, pic(n));
    },
    tips: [
      'One insert moves up at most the height: **O(log n)**. Creating by n inserts: **O(n log n)**. (Heapify, bottom-up, does it in O(n).)',
      'Index 0 is unused so that parent = **i/2** and children = **2i, 2i+1**. With 0-based arrays: parent (i−1)/2, children 2i+1, 2i+2.',
      'The new key is not swapped at every level: parents are **copied down** and temp is written once at the end.',
      'For a **min** heap change `temp > H[i / 2]` to `temp < H[i / 2]`.',
    ],
  });

  // ================================================================ heap sort: delete the max n-1 times
  VIS.add({
    id: 'heap-sort', sec: 18, order: 2, cat: 'Heap', title: 'Heap delete and heap sort',
    intro: 'Delete always removes the **root** (the maximum). The last element moves to the root and sinks **down**, swapping with the **bigger child**, until it is ≥ both children. The deleted max is kept in the freed last slot, so deleting n−1 times leaves the array **sorted**: heap sort.',
    file: 'heapsort.c',
    head: '#include <stdio.h>\n',
    code: `
/* Delete the root of heap H[1..n]. The deleted max is stored in H[n]. */
int Delete(int H[], int n) {
    int val = H[1];
    H[1] = H[n];                   /* last element goes to the root */
    H[n] = val;                    /* free slot keeps the deleted max */
    int i = 1, j = 2 * i;          /* j = left child */
    while (j <= n - 1) {           /* heap is now H[1..n-1] */
        if (j < n - 1 && H[j + 1] > H[j])
            j = j + 1;             /* j = bigger child */
        if (H[i] < H[j]) {
            int t = H[i]; H[i] = H[j]; H[j] = t;
            i = j;
            j = 2 * j;
        } else
            break;
    }
    return val;
}

void HeapSort(int H[], int n) {
    for (int k = n; k > 1; k--)    /* delete n-1 times */
        Delete(H, k);
}`,
    main: (inp) => `
void Insert(int H[], int n) {      /* H[1..n-1] is a heap, add H[n] */
    int i = n, temp = H[n];
    while (i > 1 && temp > H[i / 2]) {
        H[i] = H[i / 2];
        i = i / 2;
    }
    H[i] = temp;
}
${PRINT_C}

int main(void) {
    int H[] = {0, ${inp.A.join(', ')}};
    int n = ${inp.A.length};
    for (int i = 2; i <= n; i++)   /* create the heap first */
        Insert(H, i);
    printf("heap  : "); Print(H, n);
    HeapSort(H, n);
    printf("sorted: "); Print(H, n);
    return 0;
}`,
    input: { A: [14, 15, 5, 20, 30, 8, 40] },
    fields: [{ name: 'A', type: 'array', label: 'Array (main makes it a heap first)', min: 1, max: 99, minLen: 2, maxLen: 8 }],
    random() { return { A: Array.from({ length: rnd(4, 8) }, () => rnd(1, 60)) }; },
    trace({ A }, t) {
      const n = A.length, H = [0, ...A], keys = ['x0', ...A.map((_, p) => 'e' + (p + 1))];
      for (let k = 2; k <= n; k++) {       // main: create the heap (not traced)
        let i = k; const temp = H[k], tk = keys[k];
        while (i > 1 && temp > H[Math.floor(i / 2)]) { H[i] = H[Math.floor(i / 2)]; keys[i] = keys[Math.floor(i / 2)]; i = Math.floor(i / 2); }
        H[i] = temp; keys[i] = tk;
      }
      t.print('heap  : ' + H.slice(1).join(' ') + ' \n');
      const pic = (m, o = {}) => {
        const acls = {};
        for (let p = m + 1; p <= n; p++) acls[p] = 'ok';
        return heapViews(t, H, keys, m, { ...o, acls: { ...acls, ...(o.acls || {}) }, atitle: `Array H: heap = H[1..${m}], green = sorted part` });
      };
      t.step('void HeapSort', `main already made a max heap: **${H.slice(1).join(' ')}**. HeapSort deletes the root n − 1 = ${n - 1} times.`, { n }, pic(n));
      for (let k = n; k > 1; k--) {
        t.step(['for (int k = n; k > 1; k--)', 'Delete(H, k);'], `k = ${k}: delete the max from the heap H[1..${k}].`, { k }, pic(k, { acls: { 1: 'mark' } }));
        const val = H[1];
        [H[1], H[k]] = [H[k], H[1]]; [keys[1], keys[k]] = [keys[k], keys[1]];
        t.step(['int val = H[1];', 'H[1] = H[n];', 'H[n] = val;'], `val = ${val} (the max). The last element **${H[1]}** goes to the root, and ${val} goes to the freed slot [${k}]: it is in its **final place**.`, { n: k, val }, pic(k - 1, { acls: { 1: 'hl' } }));
        let i = 1, j = 2;
        t.step('int i = 1, j = 2 * i;', `Now let ${H[1]} sink: i = 1, j = 2 (left child). The heap is H[1..${k - 1}].`, { n: k, val, i, j }, pic(k - 1, { ptr: { i, j }, acls: { 1: 'hl' } }));
        while (true) {
          if (!(j <= k - 1)) {
            t.step('while (j <= n - 1)', `j = ${j} > n − 1 = ${k - 1}: [${i}] has no child in the heap, stop.`, { n: k, val, i, j }, pic(k - 1, { ptr: { i }, acls: { [i]: 'ok' } }));
            break;
          }
          if (j < k - 1 && H[j + 1] > H[j]) {
            t.step(['while (j <= n - 1)', 'if (j < n - 1 && H[j + 1] > H[j])', 'j = j + 1;'], `Children of [${i}]: ${H[j]} and ${H[j + 1]}. The **right** one is bigger: j = ${j + 1}.`, { n: k, val, i, j: j + 1 }, pic(k - 1, { ptr: { i, j: j + 1 }, acls: { [i]: 'hl', [j]: 'dim', [j + 1]: 'mark' } }));
            j++;
          } else {
            t.step(['while (j <= n - 1)', 'if (j < n - 1 && H[j + 1] > H[j])'], j < k - 1 ? `Children of [${i}]: ${H[j]} and ${H[j + 1]}. The **left** one is not smaller: keep j = ${j}.` : `[${i}] has only a left child in the heap (${H[j]}): j = ${j}.`, { n: k, val, i, j }, pic(k - 1, { ptr: { i, j }, acls: { [i]: 'hl', [j]: 'mark', ...(j < k - 1 ? { [j + 1]: 'dim' } : {}) } }));
          }
          if (H[i] < H[j]) {
            t.step('if (H[i] < H[j])', `${H[i]} < ${H[j]}: the parent is smaller than its bigger child, **swap** them.`, { n: k, val, i, j }, pic(k - 1, { ptr: { i, j }, acls: { [i]: 'bad', [j]: 'bad' } }));
            [H[i], H[j]] = [H[j], H[i]]; [keys[i], keys[j]] = [keys[j], keys[i]];
            i = j; j = 2 * j;
            t.step(['int t = H[i]; H[i] = H[j]; H[j] = t;', 'i = j;', 'j = 2 * j;'], `Swapped. Follow the element down: i = ${i}, j = ${j}.`, { n: k, val, i, j }, pic(k - 1, { ptr: { i, j }, acls: { [i]: 'hl' } }));
          } else {
            t.step(['if (H[i] < H[j])', 'break;'], `${H[i]} ≥ ${H[j]}: already bigger than both children. **Stop**: H[1..${k - 1}] is a heap again.`, { n: k, val, i, j }, pic(k - 1, { ptr: { i, j }, acls: { [i]: 'ok' } }));
            break;
          }
        }
      }
      t.print('sorted: ' + H.slice(1).join(' ') + ' \n');
      t.step(['for (int k = n; k > 1; k--)'], `k = 1: a single element is already in place. The array is **sorted**: ${H.slice(1).join(' ')}.`, {}, pic(0, { acls: { 1: 'ok' } }));
    },
    tips: [
      'Delete is **O(log n)** (one path from root to a leaf). Heap sort = create O(n log n) + n deletes O(n log n) = **O(n log n)**, in place, **not stable**.',
      'Always compare with the **bigger** child, and check `j < n - 1` before reading the right child: it may not exist, or it may be the sorted tail.',
      'Repeated deletes give the keys in **decreasing** order: that is a **priority queue** (top k elements, LeetCode 215 Kth Largest).',
    ],
  });
})();
