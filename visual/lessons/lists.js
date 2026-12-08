/* 🎬 Visual lessons: linked lists (sections 10, 11). Format: see assets/visual-core.js */

VIS.add({
  id: 'reverse-list', sec: 10, order: 5, cat: 'Linked list', title: 'Reverse a linked list (sliding pointers)',
  intro: 'Three pointers slide along the list together: **r** follows **q**, **q** follows **p**. At each node, `q->next = r` turns its link around. When p falls off the end, q is the new first node.',
  file: 'reverse.c',
  head: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n} *first = NULL;\n',
  code: `
void Reverse(struct Node *p) {
    struct Node *q = NULL, *r = NULL;
    while (p != NULL) {
        r = q;
        q = p;
        p = p->next;
        q->next = r;
    }
    first = q;
}`,
  main: (inp) => `
void Create(int A[], int n) {
    struct Node *t, *last;
    first = malloc(sizeof(struct Node));
    first->data = A[0]; first->next = NULL;
    last = first;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = NULL;
        last->next = t; last = t;
    }
}

int main(void) {
    int A[] = {${inp.A.join(', ')}};
    Create(A, ${inp.A.length});
    Reverse(first);
    for (struct Node *p = first; p; p = p->next)
        printf("%d ", p->data);
    printf("\\n");
    return 0;
}`,
  input: { A: [8, 3, 7, 12, 9] },
  fields: [{ name: 'A', type: 'array', label: 'List values', maxLen: 7 }],
  random() { const n = 3 + Math.floor(Math.random() * 4); return { A: Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 50)) }; },
  trace({ A }, t) {
    const nodes = {}, order = A.map((_, i) => 'n' + i);
    A.forEach((v, i) => { nodes['n' + i] = { v, next: i + 1 < A.length ? 'n' + (i + 1) : null }; });
    let first = 'n0', p = 'n0', q = null, r = null;
    const name = (id) => (id === null ? 'NULL' : String(nodes[id].v));
    const pic = (cls = {}) => [t.list(nodes, order, { ptr: { first, p, q, r }, cls })];
    const vars = () => ({ p: name(p), q: name(q), r: name(r) });
    t.step('struct Node *q = NULL', 'Start: **p** is on the first node, **q** and **r** are NULL.', vars(), pic());
    while (true) {
      t.step('while (p != NULL)', p !== null ? `p is on ${name(p)}: keep going.` : 'p is NULL: every link has been turned around.', vars(), pic());
      if (p === null) break;
      r = q;
      t.step('r = q;', `r takes q's place (${name(r)}).`, vars(), pic());
      q = p;
      t.step('q = p;', `q takes p's place: the node ${name(q)} is the one we fix now.`, vars(), pic({ [q]: 'hl' }));
      p = nodes[p].next;
      t.step('p = p->next;', `p moves on to ${name(p)} **before** we break q's link (otherwise the rest of the list is lost).`, vars(), pic({ [q]: 'hl' }));
      nodes[q].next = r;
      t.step('q->next = r;', `Turn the link of ${name(q)} around: it now points to ${name(r)}.`, vars(), pic({ [q]: 'ok' }));
    }
    first = q;
    t.step('first = q;', `q is on the old last node: make it **first**. The list is reversed.`, vars(), pic());
    const out = [];
    for (let x = first; x !== null; x = nodes[x].next) out.push(nodes[x].v);
    t.print(out.join(' ') + ' \n');
  },
  tips: [
    'Time **O(n)**, extra space **O(1)**: only three pointers. Reversing by copying the values into an array also takes O(n) but needs O(n) extra space.',
    'The order inside the loop matters: move `p` forward **before** `q->next = r`, or you lose the rest of the list.',
    'LeetCode 206 (Reverse Linked List) is exactly this loop; also learn the recursive version (section 10).',
  ],
});

(function () {
  // ----- shared helpers for the lessons below -----
  const HEAD = `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *first = NULL;

void create(int A[], int n) {
    struct Node *t, *last;
    first = malloc(sizeof(struct Node));
    first->data = A[0]; first->next = NULL;
    last = first;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = NULL;
        last->next = t; last = t;
    }
}

void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\\n");
}

int count(struct Node *p) { int c = 0; while (p) { c++; p = p->next; } return c; }
`;
  // nodes {id: {v, next}} + order, ids pre0, pre1, ...
  const mk = (A, pre = 'n') => {
    const nodes = {}, order = A.map((_, i) => pre + i);
    A.forEach((v, i) => { nodes[pre + i] = { v, next: i + 1 < A.length ? pre + (i + 1) : null }; });
    return { nodes, order };
  };
  const walk = (nodes, h) => { const o = []; for (let x = h; x !== null; x = nodes[x].next) o.push(nodes[x].v); return o; };
  const randSorted = (n, hi = 40) => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * hi)).sort((a, b) => a - b);
  const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  // ===== insert in a sorted list =====
  VIS.add({
    id: 'sorted-insert-list', sec: 10, order: 2, cat: 'Linked list', title: 'Insert into a sorted linked list',
    intro: 'To keep the list sorted, walk **p** to the first node bigger than x, with a tail pointer **q** one node behind. The new node t goes between q and p. If q is still NULL, x is the smallest and t becomes the new first node.',
    file: 'sortedinsert.c',
    head: HEAD,
    code: `
void SortedInsert(int x) {
    struct Node *t, *p = first, *q = NULL;
    t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    while (p != NULL && p->data < x) {
        q = p;
        p = p->next;
    }
    if (q == NULL) {
        t->next = first;
        first = t;
    } else {
        t->next = q->next;
        q->next = t;
    }
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    create(A, ${inp.A.length});
    SortedInsert(${inp.x});
    Display(first);
    return 0;
}`,
    input: { A: [10, 15, 20, 25, 30], x: 28 },
    fields: [
      { name: 'A', type: 'array', label: 'Sorted list', maxLen: 7, sorted: true },
      { name: 'x', type: 'int', label: 'Insert x' },
    ],
    random() {
      const A = randSorted(randInt(3, 6));
      const r = Math.random();
      const x = r < 0.15 ? A[0] - randInt(1, 5) : r < 0.3 ? A[A.length - 1] + randInt(1, 5) : r < 0.4 ? A[1] : randInt(1, 40);
      return { A, x };
    },
    trace({ A, x }, t) {
      const { nodes, order } = mk(A);
      let first = 'n0', p = first, q = null, tt = null;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const vars = () => ({ x, t: tt === null ? '?' : nm(tt), p: nm(p), q: nm(q) });
      const slot = () => (q === null ? 0 : order.indexOf(q) + 0.5);   // under the gap between q and p
      const pic = (cls = {}, below = true) => [t.list(nodes, order, {
        ptr: { first, p, q, t: tt }, cls: tt ? { t: 'new', ...cls } : cls, at: tt && below ? { t: [slot(), 1] } : {},
      })];
      t.step('struct Node *t, *p = first, *q = NULL;', `Start: **p** is on the first node (${nm(p)}), the tail pointer **q** is NULL.`, vars(), pic());
      nodes.t = { v: x, next: null }; tt = 't';
      t.step(['t = malloc(sizeof(struct Node));', 't->data = x;', 't->next = NULL;'], `Make the new node t with ${x} (drawn under the list). It is not linked yet.`, vars(), pic());
      while (true) {
        if (p === null) {
          t.step('while (p != NULL && p->data < x)', `p is NULL: every node is smaller than ${x}, so t goes **after the last node**.`, vars(), pic());
          break;
        }
        const go = nodes[p].v < x;
        t.step('while (p != NULL && p->data < x)', go ? `${nodes[p].v} < ${x}: x belongs further right, keep walking.` : `${nodes[p].v} ≥ ${x}: stop. t must go **before p** (${nodes[p].v}).`, vars(), pic({ [p]: 'hl' }));
        if (!go) break;
        q = p;
        t.step('q = p;', `q follows p (now on ${nm(q)}): we need the node **before** the insert place.`, vars(), pic({ [p]: 'hl' }));
        p = nodes[p].next;
        t.step('p = p->next;', `p moves on to ${nm(p)}.`, vars(), pic(p ? { [p]: 'hl' } : {}));
      }
      if (q === null) {
        t.step('if (q == NULL)', `q is NULL: p never moved, so ${x} is the **smallest**. t goes before first.`, vars(), pic());
        nodes.t.next = first;
        t.step('t->next = first;', `t points to the old first node (${nm(first)}).`, vars(), pic());
        first = 't';
        t.step('first = t;', `first now points to t: ${x} is the new first node.`, vars(), pic());
        order.unshift('t');
      } else {
        t.step('if (q == NULL)', `q is on ${nm(q)}: t goes **between q and p**.`, vars(), pic({ [q]: 'mark' }));
        nodes.t.next = nodes[q].next;
        t.step('t->next = q->next;', `First link t to the rest: t → ${nm(nodes.t.next)}. (Doing this first keeps the rest of the list safe.)`, vars(), pic({ [q]: 'mark' }));
        nodes[q].next = 't';
        t.step('q->next = t;', `Then q → t. Only **2 links** changed.`, vars(), pic({ [q]: 'mark' }));
        order.splice(order.indexOf(q) + 1, 0, 't');
      }
      t.step(t.src.length, `Done: the list is still sorted: **${walk(nodes, first).join(' ')}**.`, vars(), pic({ t: 'ok' }, false));
      t.print(walk(nodes, first).join(' ') + ' \n');
    },
    tips: [
      'Time **O(n)** (walking p and q), the two link changes are O(1). Space O(1).',
      'Without the tail pointer q you would stop on p but could not change the link of the node **before** p. The other way: test `p->next->data < x` instead.',
      'Order matters: `t->next = q->next` before `q->next = t`. The other order loses the rest of the list.',
      'Interview: LeetCode 147 (Insertion Sort List) uses this insert for every node.',
    ],
  });

  // ===== delete the node at a position =====
  VIS.add({
    id: 'delete-list', sec: 10, order: 3, cat: 'Linked list', title: 'Delete a node at a position',
    intro: 'To delete node number pos, walk **p** onto it with a tail pointer **q** one node behind. Then q jumps over p (`q->next = p->next`) and p is freed. Deleting the first node is a special case: first moves to the next node.',
    file: 'delete.c',
    head: HEAD,
    code: `
int Delete(int pos) {
    struct Node *p, *q = NULL;
    int x = -1;
    if (pos < 1 || pos > count(first))
        return -1;
    if (pos == 1) {
        p = first;
        first = first->next;
        x = p->data;
        free(p);
    } else {
        p = first;
        for (int i = 0; i < pos - 1; i++) {
            q = p;
            p = p->next;
        }
        q->next = p->next;
        x = p->data;
        free(p);
    }
    return x;
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    create(A, ${inp.A.length});
    int x = Delete(${inp.pos});
    printf("deleted %d: ", x);
    Display(first);
    return 0;
}`,
    input: { A: [8, 3, 7, 12, 9, 6], pos: 4 },
    fields: [
      { name: 'A', type: 'array', label: 'List values', maxLen: 7 },
      { name: 'pos', type: 'int', label: 'Position (1 = first)', min: -1, max: 9 },
    ],
    random() {
      const n = randInt(2, 6);
      const A = Array.from({ length: n }, () => randInt(1, 50));
      const r = Math.random();
      return { A, pos: r < 0.15 ? n + 1 : r < 0.3 ? 1 : r < 0.45 ? n : randInt(1, n) };
    },
    trace({ A, pos }, t) {
      const { nodes, order } = mk(A);
      let first = 'n0', p = null, q = null, x = -1, i = null, gone = null, freed = false;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v) + (freed && id === gone ? ' (freed)' : ''));
      const vars = () => { const o = { pos, p: p === null ? '?' : nm(p), q: nm(q), x }; if (i !== null) o.i = i; return o; };
      const pic = (cls = {}) => {
        const at = {};
        if (gone && !freed) at[gone] = [Math.max(0, order.length && q ? order.indexOf(q) + 1 : 0), 1];
        return [t.list(nodes, order, { ptr: { first, q, p: freed ? null : p }, cls: gone && !freed ? { ...cls, [gone]: 'bad' } : cls, at })];
      };
      t.step(['struct Node *p, *q = NULL;', 'int x = -1;'], `Start: q = NULL, x = −1 (the answer if pos is bad).`, vars(), pic());
      const n = A.length;
      if (pos < 1 || pos > n) {
        t.step(['if (pos < 1 || pos > count(first))', 'return -1;'], `pos ${pos} is not between 1 and ${n} (the length): **nothing to delete**, return −1.`, vars(), pic());
        t.print(`deleted -1: ${walk(nodes, first).join(' ')} \n`);
        return;
      }
      t.step('if (pos < 1 || pos > count(first))', `pos ${pos} is between 1 and ${n} (the length): valid.`, vars(), pic());
      if (pos === 1) {
        t.step('if (pos == 1)', `pos is 1: delete the **first** node.`, vars(), pic());
        p = first;
        t.step('p = first;@1', `p holds the first node (${nm(p)}), so we can still free it after first moves.`, vars(), pic({ [p]: 'hl' }));
        first = nodes[first].next; gone = p;
        order.splice(order.indexOf(p), 1);
        t.step('first = first->next;', `first moves to ${nm(first)}. Node ${nodes[p].v} is out of the list.`, vars(), pic());
        x = nodes[p].v;
        t.step('x = p->data;@1', `Save the value: x = ${x}.`, vars(), pic());
        freed = true;
        t.step('free(p);@1', `free(p): give the node's memory back to the heap.`, vars(), pic());
      } else {
        t.step('if (pos == 1)', `pos is ${pos}, not 1: we need the node before it too.`, vars(), pic());
        p = first;
        t.step('p = first;@2', `p starts on the first node. It must move pos − 1 = ${pos - 1} time${pos - 1 === 1 ? '' : 's'}.`, vars(), pic({ [p]: 'hl' }));
        for (i = 0; ; i++) {
          if (!(i < pos - 1)) {
            t.step('for (int i = 0; i < pos - 1; i++)', `i = ${i} is not < ${pos - 1}: p is on node number ${pos} (${nm(p)}), q is just behind it.`, vars(), pic({ [p]: 'hl', [q]: 'mark' }));
            break;
          }
          t.step('for (int i = 0; i < pos - 1; i++)', `i = ${i} < ${pos - 1}: move once more.`, vars(), pic({ [p]: 'hl', ...(q ? { [q]: 'mark' } : {}) }));
          q = p; p = nodes[p].next;
          t.step(['q = p;', 'p = p->next;'], `q follows p (${nm(q)}), p moves to ${nm(p)}.`, vars(), pic({ [p]: 'hl', [q]: 'mark' }));
        }
        i = null;
        nodes[q].next = nodes[p].next; gone = p;
        order.splice(order.indexOf(p), 1);
        t.step('q->next = p->next;', `q jumps over p: ${nm(q)} → ${nm(nodes[q].next)}. Node ${nodes[p].v} is out of the list.`, vars(), pic({ [q]: 'mark' }));
        x = nodes[p].v;
        t.step('x = p->data;@2', `Save the value **before** freeing: x = ${x}.`, vars(), pic({ [q]: 'mark' }));
        freed = true;
        t.step('free(p);@2', `free(p): the node's memory goes back to the heap.`, vars(), pic());
      }
      t.step('return x;', `Return ${x}. The list is now **${walk(nodes, first).join(' ')}**.`, vars(), pic());
      t.print(`deleted ${x}: ${walk(nodes, first).join(' ')} \n`);
    },
    tips: [
      'Time: O(1) for the first node, up to **O(n)** for the last one (p moves pos − 1 times). Space O(1).',
      'Always `free` the removed node, and read its data **before** free: reading freed memory is undefined behaviour.',
      'To delete a middle node you need the node **before** it, so a singly list needs the tail pointer q (a doubly list does not).',
      'Interview: LeetCode 203 (Remove Linked List Elements), 19 (Remove Nth Node From End).',
    ],
  });

  // ===== remove duplicates from a sorted list =====
  VIS.add({
    id: 'remove-duplicates-list', sec: 10, order: 4, cat: 'Linked list', title: 'Remove duplicates from a sorted list',
    intro: 'In a sorted list equal values sit next to each other. **p** and **q** are neighbours: if their values differ, both slide one step; if they are equal, q is a copy, so it is unlinked and freed, and q moves to the new `p->next`.',
    file: 'duplicates.c',
    head: HEAD,
    code: `
void RemoveDuplicate(struct Node *p) {
    struct Node *q = p->next;
    while (q != NULL) {
        if (p->data != q->data) {
            p = q;
            q = q->next;
        } else {
            p->next = q->next;
            free(q);
            q = p->next;
        }
    }
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    create(A, ${inp.A.length});
    RemoveDuplicate(first);
    Display(first);
    return 0;
}`,
    input: { A: [3, 5, 5, 8, 8, 8] },
    fields: [{ name: 'A', type: 'array', label: 'Sorted list', maxLen: 8, sorted: true }],
    random() {
      if (Math.random() < 0.15) { const v = randInt(1, 30); return { A: [v, v, v] }; }
      const A = [];
      let v = randInt(1, 10);
      const n = randInt(3, 7);
      while (A.length < n) { A.push(v); if (Math.random() < 0.55) v += randInt(1, 6); }
      return { A };
    },
    trace({ A }, t) {
      const { nodes, order } = mk(A);
      const first = 'n0';
      let p = first, q = null, gone = null;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const vars = () => ({ p: nm(p), q: q === 'x' ? '(freed)' : nm(q) });
      const pic = (cls = {}) => {
        const at = gone ? { [gone]: [order.indexOf(p) + 1, 1] } : {};
        return [t.list(nodes, order, { ptr: { first, p, q: q === 'x' ? null : q }, cls: gone ? { ...cls, [gone]: 'bad' } : cls, at })];
      };
      q = nodes[p].next;
      t.step('struct Node *q = p->next;', `p is on the first node (${nm(p)}), q on its neighbour (${nm(q)}).`, vars(), pic());
      while (true) {
        if (q === null) {
          t.step('while (q != NULL)', `q is NULL: p was the last node. Every duplicate is gone.`, vars(), pic());
          break;
        }
        t.step('while (q != NULL)', `q is on ${nm(q)}: keep checking.`, vars(), pic({ [p]: 'hl', [q]: 'hl' }));
        if (nodes[p].v !== nodes[q].v) {
          t.step('if (p->data != q->data)', `${nodes[p].v} ≠ ${nodes[q].v}: different values, nothing to delete.`, vars(), pic({ [p]: 'ok', [q]: 'hl' }));
          p = q; q = nodes[q].next;
          t.step(['p = q;', 'q = q->next;'], `Slide both one step: p on ${nm(p)}, q on ${nm(q)}.`, vars(), pic());
        } else {
          t.step('if (p->data != q->data)', `${nodes[p].v} = ${nodes[q].v}: **q is a duplicate**, delete it.`, vars(), pic({ [p]: 'hl', [q]: 'bad' }));
          nodes[p].next = nodes[q].next; gone = q;
          order.splice(order.indexOf(q), 1);
          t.step('p->next = q->next;', `p jumps over q: ${nm(p)} → ${nm(nodes[p].next)}.`, vars(), pic({ [p]: 'hl' }));
          gone = null; q = 'x';
          t.step('free(q);', `free(q): the copy's memory goes back to the heap. **p stays** (the next node may be another copy).`, vars(), pic({ [p]: 'hl' }));
          q = nodes[p].next;
          t.step('q = p->next;@2', `q moves to the new neighbour of p: ${nm(q)}.`, vars(), pic());
        }
      }
      t.step(t.src.length, `Result: **${walk(nodes, first).join(' ')}**: each value once.`, vars(), pic());
      t.print(walk(nodes, first).join(' ') + ' \n');
    },
    tips: [
      'Time **Θ(n)**: it always walks the whole list once. Space O(1).',
      'When the values are equal, **do not move p**: after deleting q, the new neighbour may be another copy (8 8 8).',
      'Works only on a **sorted** list. For an unsorted list use a hash set, O(n) extra space.',
      'Interview: LeetCode 83 (Remove Duplicates from Sorted List); 82 removes every value that has a duplicate.',
    ],
  });

  // ===== merge two sorted lists =====
  VIS.add({
    id: 'merge-lists', sec: 10, order: 6, cat: 'Linked list', title: 'Merge two sorted linked lists',
    intro: 'Compare the front nodes of both lists and attach the smaller one to the end of the result (**third** = head of the result, **last** = its end). No new nodes are made: the existing nodes are relinked. When one list runs out, the rest of the other is attached in one step.',
    file: 'merge.c',
    head: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *create(int A[], int n) {
    struct Node *head, *t, *last;
    head = malloc(sizeof(struct Node));
    head->data = A[0]; head->next = NULL; last = head;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = NULL;
        last->next = t; last = t;
    }
    return head;
}

void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\\n");
}
`,
    code: `
struct Node *Merge(struct Node *p, struct Node *q) {
    struct Node *third, *last;
    if (p->data < q->data) {
        third = last = p;
        p = p->next;
    } else {
        third = last = q;
        q = q->next;
    }
    last->next = NULL;
    while (p && q) {
        if (p->data < q->data) {
            last->next = p;
            last = p;
            p = p->next;
        } else {
            last->next = q;
            last = q;
            q = q->next;
        }
        last->next = NULL;
    }
    if (p) last->next = p;
    else last->next = q;
    return third;
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}}, B[] = {${inp.B.join(', ')}};
    struct Node *first = create(A, ${inp.A.length});
    struct Node *second = create(B, ${inp.B.length});
    Display(Merge(first, second));
    return 0;
}`,
    input: { A: [2, 8, 10, 15], B: [4, 7, 12, 14] },
    fields: [
      { name: 'A', type: 'array', label: 'First sorted list', maxLen: 5, sorted: true },
      { name: 'B', type: 'array', label: 'Second sorted list', maxLen: 5, sorted: true },
    ],
    random() {
      if (Math.random() < 0.15) return { A: randSorted(3, 20), B: randSorted(2, 20).map((v) => v + 30) };
      return { A: randSorted(randInt(1, 5)), B: randSorted(randInt(1, 5)) };
    },
    trace({ A, B }, t) {
      const a = mk(A, 'a'), b = mk(B, 'b');
      const nodes = { ...a.nodes, ...b.nodes };
      const at = {};
      a.order.forEach((id, i) => { at[id] = [i, 0]; });
      b.order.forEach((id, i) => { at[id] = [i, 1]; });
      let p = 'a0', q = 'b0', third = null, last = null, k = 0;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const vars = () => ({ p: nm(p), q: nm(q), third: third === null ? '?' : nm(third), last: last === null ? '?' : nm(last) });
      const pic = (cls = {}) => {
        const c = {};
        Object.keys(at).forEach((id) => { if (at[id][1] === 2) c[id] = 'ok'; });
        return [t.list(nodes, [], { ptr: { p, q, third, last }, cls: { ...c, ...cls }, at, note: 'top: first list · middle: second list · bottom: merged list' })];
      };
      const take = (id) => { at[id] = [k++, 2]; };
      t.step('struct Node *third, *last;', `p is on the first list (top row), q on the second (middle row). The merged list will grow in the **bottom row**.`, vars(), pic());
      const pq = () => ({ [p]: 'hl', [q]: 'hl' });
      if (nodes[p].v < nodes[q].v) {
        t.step('if (p->data < q->data) {@1', `${nm(p)} < ${nm(q)}: the smallest node is p's.`, vars(), pic(pq()));
        third = last = p; take(p);
        t.step('third = last = p;', `${nm(p)} is the head of the result: **third** and **last** both point to it.`, vars(), pic());
        p = nodes[p].next;
        t.step('p = p->next;@1', `p moves on to ${nm(p)}.`, vars(), pic());
      } else {
        t.step('if (p->data < q->data) {@1', `${nm(p)} ≥ ${nm(q)}: the smallest node is q's.`, vars(), pic(pq()));
        third = last = q; take(q);
        t.step('third = last = q;', `${nm(q)} is the head of the result: **third** and **last** both point to it.`, vars(), pic());
        q = nodes[q].next;
        t.step('q = q->next;@1', `q moves on to ${nm(q)}.`, vars(), pic());
      }
      nodes[last].next = null;
      t.step('last->next = NULL;@1', `Cut the old link of last: the result is just ${nm(last)} for now.`, vars(), pic());
      while (true) {
        if (!(p && q)) {
          t.step('while (p && q)', `${p ? 'q' : 'p'} is NULL: one list is used up, stop comparing.`, vars(), pic());
          break;
        }
        t.step('while (p && q)', `Both lists still have nodes: compare ${nm(p)} and ${nm(q)}.`, vars(), pic(pq()));
        if (nodes[p].v < nodes[q].v) {
          t.step('if (p->data < q->data) {@2', `${nm(p)} < ${nm(q)}: take p's node.`, vars(), pic({ [p]: 'hl' }));
          nodes[last].next = p; take(p);
          t.step('last->next = p;@1', `Attach ${nm(p)} after ${nm(last)}.`, vars(), pic());
          last = p; p = nodes[p].next;
          t.step(['last = p;@2', 'p = p->next;@2'], `last moves to ${nm(last)}; p moves on to ${nm(p)}.`, vars(), pic());
        } else {
          t.step('if (p->data < q->data) {@2', `${nm(p)} ≥ ${nm(q)}: take q's node.`, vars(), pic({ [q]: 'hl' }));
          nodes[last].next = q; take(q);
          t.step('last->next = q;@1', `Attach ${nm(q)} after ${nm(last)}.`, vars(), pic());
          last = q; q = nodes[q].next;
          t.step(['last = q;@2', 'q = q->next;@2'], `last moves to ${nm(last)}; q moves on to ${nm(q)}.`, vars(), pic());
        }
        nodes[last].next = null;
        t.step('last->next = NULL;@2', `Cut last's old link: the result ends at ${nm(last)}.`, vars(), pic());
      }
      const rest = p || q;
      nodes[last].next = rest;
      t.step(p ? 'if (p) last->next = p;' : 'else last->next = q;', `Attach the **rest** of the ${p ? 'first' : 'second'} list (${walk(nodes, rest).join(' ')}) in one step: they are already sorted.`, vars(), pic());
      for (let x = rest; x !== null; x = nodes[x].next) take(x);
      const res = walk(nodes, third);
      t.step('return third;', `Return third. Merged list: **${res.join(' ')}** (${res.length} nodes, no new node made).`, vars(), pic());
      t.print(res.join(' ') + ' \n');
    },
    tips: [
      'Time **Θ(m + n)**: every node is attached once. Extra space O(1): only pointers change.',
      '`last->next = NULL` after each attach is not strictly needed (the next attach overwrites it), but it keeps the result a proper list at every moment.',
      'This merge is the heart of **merge sort** on linked lists (LeetCode 148), and of LeetCode 21 (Merge Two Sorted Lists).',
      'A dummy head node removes the special first `if`: interviewers like that version.',
    ],
  });

  // ===== detect a loop (Floyd) =====
  VIS.add({
    id: 'loop-list', sec: 10, order: 7, cat: 'Linked list', title: 'Detect a loop (slow and fast pointers)',
    intro: 'p moves **one** node per step, q moves **two**. In a straight list q reaches NULL. If the last node links back into the list, q goes round the loop and catches p: they **meet** on the same node. No extra memory is needed.',
    file: 'isloop.c',
    head: HEAD,
    code: `
int isLoop(struct Node *f) {
    struct Node *p = f, *q = f;
    do {
        p = p->next;
        q = q->next;
        q = q ? q->next : q;
    } while (p && q && p != q);
    return (p && p == q) ? 1 : 0;
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    create(A, ${inp.A.length});
${inp.L > 0 ? `    struct Node *t1 = first, *t2 = first;      // make a loop: last -> node ${inp.L}
    for (int i = 1; i < ${inp.L}; i++) t1 = t1->next;
    while (t2->next) t2 = t2->next;
    t2->next = t1;
` : ''}    printf("loop? %d\\n", isLoop(first));
    return 0;
}`,
    input: { A: [8, 3, 7, 12, 9, 6], L: 3 },
    fields: [
      { name: 'A', type: 'array', label: 'List values', maxLen: 8, distinct: true },
      { name: 'L', type: 'int', label: 'Last node links back to node # (0 = no loop)', min: 0, max: 8 },
    ],
    validate(inp) { if (inp.L > inp.A.length) return `The list has only ${inp.A.length} nodes: pick a node # from 0 to ${inp.A.length}.`; return ''; },
    random() {
      const n = randInt(1, 7);
      const vals = [];
      while (vals.length < n) { const v = randInt(1, 50); if (!vals.includes(v)) vals.push(v); }
      return { A: vals, L: Math.random() < 0.35 ? 0 : randInt(1, n) };
    },
    trace({ A, L }, t) {
      const { nodes, order } = mk(A);
      if (L > 0) nodes[order[order.length - 1]].next = order[L - 1];
      const f = 'n0';
      let p = f, q = f, it = 0;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const vars = () => ({ p: nm(p), q: nm(q), steps: it });
      const pic = (done) => {
        const cls = {};
        if (p) cls[p] = 'hl';
        if (q) cls[q] = 'mark';
        if (done && p && p === q) cls[p] = 'ok';
        return [t.list(nodes, order, { ptr: { first: f, p, q }, cls, note: L > 0 ? `the last node links back to node ${L} (${nodes[order[L - 1]].v})` : 'no loop: the last node points to NULL' })];
      };
      t.step('struct Node *p = f, *q = f;', `p (slow) and q (fast) both start on the first node. ${L > 0 ? 'This list has a loop: the last node points back.' : ''}`, vars(), pic());
      while (true) {
        it++;
        p = nodes[p].next;
        t.step('p = p->next;', `p moves **one** step: ${nm(p)}.`, vars(), pic());
        q = nodes[q].next;
        t.step('q = q->next;', `q moves its first step: ${nm(q)}.`, vars(), pic());
        if (q) {
          q = nodes[q].next;
          t.step('q = q ? q->next : q;', `q is not NULL, so it moves a **second** step: ${nm(q)}.`, vars(), pic());
        } else {
          t.step('q = q ? q->next : q;', `q is already NULL: it stays NULL (we must not read NULL->next).`, vars(), pic());
        }
        if (p && q && p !== q) {
          t.step('} while (p && q && p != q);', `p on ${nm(p)}, q on ${nm(q)}: not NULL and not the same node, go on.`, vars(), pic());
        } else {
          t.step('} while (p && q && p != q);', p && p === q ? `p and q are on the **same node** (${nm(p)}): stop.` : `q is NULL: stop.`, vars(), pic(true));
          break;
        }
      }
      const r = p && p === q ? 1 : 0;
      t.step('return (p && p == q) ? 1 : 0;', r ? `They met on a real node: **there is a loop**. Return 1.` : `q fell off the end: the list is **straight** (no loop). Return 0.`, vars(), pic(true));
      t.print(`loop? ${r}\n`);
    },
    tips: [
      'Time **O(n)**, space **O(1)**. Storing every visited address in a set also works but needs O(n) memory.',
      'Classic bug: on a 1-node list without a loop p and q both become NULL, and `return p == q` would say "loop". Check `p != NULL` too.',
      'Follow-up (LeetCode 142): after they meet, put p back at the head and move both **one** step at a time: they meet at the first node of the loop.',
      'Interview: LeetCode 141 (Linked List Cycle), 876 (middle of the list with the same slow/fast idea).',
    ],
  });

  // ===== doubly linked list insert =====
  VIS.add({
    id: 'doubly-insert', sec: 10, order: 8, cat: 'Linked list', title: 'Insert into a doubly linked list',
    intro: 'Every node has two links: **next** (to the right) and **prev** (to the left). Inserting t after p changes **4 links**: first t\'s own two links, then the neighbours point back to t. Position 0 (before first) is the special case.',
    file: 'doubly.c',
    head: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    struct Node *prev;
    int data;
    struct Node *next;
} *first = NULL;

void create(int A[], int n) {
    struct Node *t, *last;
    first = malloc(sizeof(struct Node));
    first->data = A[0];
    first->prev = first->next = NULL;
    last = first;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i];
        t->next = last->next;
        t->prev = last;
        last->next = t;
        last = t;
    }
}

void Display(struct Node *p) {
    while (p) {
        printf("%d", p->data);
        p = p->next;
        if (p) printf(" <-> ");
    }
    printf("\\n");
}

int Length(struct Node *p) { int len = 0; while (p) { len++; p = p->next; } return len; }
`,
    code: `
void Insert(int pos, int x) {
    struct Node *t, *p = first;
    if (pos < 0 || pos > Length(first))
        return;
    t = malloc(sizeof(struct Node));
    t->data = x;
    if (pos == 0) {
        t->prev = NULL;
        t->next = first;
        if (first) first->prev = t;
        first = t;
    } else {
        for (int i = 0; i < pos - 1; i++)
            p = p->next;
        t->next = p->next;
        t->prev = p;
        if (p->next) p->next->prev = t;
        p->next = t;
    }
}`,
    main: (inp) => `
int main(void) {
    int A[] = {${inp.A.join(', ')}};
    create(A, ${inp.A.length});
    Insert(${inp.pos}, ${inp.x});
    Display(first);
    return 0;
}`,
    input: { A: [10, 20, 30, 40, 50], pos: 3, x: 35 },
    fields: [
      { name: 'A', type: 'array', label: 'List values', maxLen: 6 },
      { name: 'pos', type: 'int', label: 'Insert after node # (0 = before first)', min: -1, max: 9 },
      { name: 'x', type: 'int', label: 'Value x' },
    ],
    random() {
      const n = randInt(2, 6);
      const A = Array.from({ length: n }, () => randInt(1, 50));
      const r = Math.random();
      return { A, pos: r < 0.2 ? 0 : r < 0.35 ? n : r < 0.42 ? n + 1 : randInt(1, n), x: randInt(1, 99) };
    },
    trace({ A, pos, x }, t) {
      const { nodes, order } = mk(A);
      order.forEach((id, i) => { nodes[id].prev = i ? order[i - 1] : null; });
      let first = 'n0', p = first, tt = null, i = null;
      const nm = (id) => (id === null ? 'NULL' : String(nodes[id].v));
      const vars = () => { const o = { pos, x, p: nm(p), t: tt ? nm(tt) : '?' }; if (i !== null) o.i = i; return o; };
      const pic = (cls = {}, below = true) => [t.list(nodes, order, {
        prev: true, ptr: { first, p, t: tt }, cls: tt ? { t: 'new', ...cls } : cls, at: tt && below ? { t: [pos ? pos - 0.5 : 0, 1] } : {},
        note: 'top arrows: next · arrows above the nodes: prev',
      })];
      const show = () => walk(nodes, first).join(' <-> ') + '\n';
      t.step('struct Node *t, *p = first;', `p starts on the first node (${nm(p)}).`, vars(), pic());
      const n = A.length;
      if (pos < 0 || pos > n) {
        t.step(['if (pos < 0 || pos > Length(first))', 'return;'], `pos ${pos} is not between 0 and ${n} (the length): **nothing is inserted**.`, vars(), pic());
        t.print(show());
        return;
      }
      t.step('if (pos < 0 || pos > Length(first))', `pos ${pos} is between 0 and ${n}: valid.`, vars(), pic());
      nodes.t = { v: x, next: null, prev: null }; tt = 't';
      t.step(['t = malloc(sizeof(struct Node));', 't->data = x;'], `Make the new node t with ${x} (drawn under the list, not linked yet).`, vars(), pic());
      if (pos === 0) {
        t.step('if (pos == 0)', `pos is 0: t goes **before the first node**.`, vars(), pic());
        nodes.t.prev = null;
        t.step('t->prev = NULL;', `Nothing is before t: t->prev = NULL.`, vars(), pic());
        nodes.t.next = first;
        t.step('t->next = first;', `t → ${nm(first)} (the old first node).`, vars(), pic());
        nodes[first].prev = 't';
        t.step('if (first) first->prev = t;', `The old first node points back to t: ${nm(first)}.prev = t.`, vars(), pic({ [first]: 'hl' }));
        first = 't';
        t.step('first = t;', `first now points to t.`, vars(), pic());
        order.unshift('t');
      } else {
        t.step('if (pos == 0)', `pos is ${pos}: walk p to node number ${pos}, then insert after it.`, vars(), pic());
        for (i = 0; ; i++) {
          if (!(i < pos - 1)) {
            t.step('for (int i = 0; i < pos - 1; i++)', `i = ${i} is not < ${pos - 1}: p is on node ${pos} (${nm(p)}). t goes after it.`, vars(), pic({ [p]: 'hl' }));
            break;
          }
          p = nodes[p].next;
          t.step(['for (int i = 0; i < pos - 1; i++)', 'p = p->next;'], `i = ${i} < ${pos - 1}: p moves to ${nm(p)}.`, vars(), pic({ [p]: 'hl' }));
        }
        i = null;
        const nx = nodes[p].next;
        nodes.t.next = nx;
        t.step('t->next = p->next;', `① t → ${nm(nx)} (the node after p${nx ? '' : ': p is the last node'}).`, vars(), pic({ [p]: 'hl' }));
        nodes.t.prev = p;
        t.step('t->prev = p;', `② t points back to p (${nm(p)}). t's own links are ready.`, vars(), pic({ [p]: 'hl' }));
        if (nx) {
          nodes[nx].prev = 't';
          t.step('if (p->next) p->next->prev = t;', `③ The node after p (${nm(nx)}) points back to t. This must come **before** ④, while p->next still reaches it.`, vars(), pic({ [p]: 'hl', [nx]: 'hl' }));
        } else {
          t.step('if (p->next) p->next->prev = t;', `③ p->next is NULL (p is the last node): there is no node after p to fix.`, vars(), pic({ [p]: 'hl' }));
        }
        nodes[p].next = 't';
        t.step('p->next = t;', `④ p → t. **4 links** changed in total${nx ? '' : ' (3 here, at the end)'}.`, vars(), pic({ [p]: 'hl' }));
        order.splice(order.indexOf(p) + 1, 0, 't');
      }
      t.step(t.src.length, `Done: **${walk(nodes, first).join(' ⇄ ')}**. Each node is reachable from both sides.`, vars(), pic({ t: 'ok' }, false));
      t.print(show());
    },
    tips: [
      'Before first: **O(1)**. After position pos: p moves pos − 1 times, up to **O(n)**.',
      'Order: set t\'s two links first (① ②), then `p->next->prev = t` (③) **before** `p->next = t` (④); otherwise p->next already is t.',
      'Forgetting `if (p->next)` crashes when inserting after the last node (NULL->prev).',
      'Each node costs one more pointer, but deleting a node you already hold is O(1). LRU cache (LeetCode 146) is a doubly list + hash map.',
    ],
  });
})();
