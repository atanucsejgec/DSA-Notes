/* 🎬 Visual lessons: stacks and queues (sections 12, 13). Format: see assets/visual-core.js */

(function () {
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (s) => s[rnd(s.length)];
  const ch = (c) => `'${c}'`;

  // ops field shared by the two queue lessons: "5 8 3 - - 9" (number = enqueue, - = dequeue)
  const OPS_PATTERN = '^(\\d{1,2}|-)( +(\\d{1,2}|-))*$';
  const OPS_HINT = 'numbers 0–99 (enqueue) and - (dequeue), separated by spaces, e.g. 5 8 - 3';
  const parseOps = (s) => s.trim().split(/\s+/).map((x) => (x === '-' ? null : Number(x)));
  const randomOps = (n, pDel) => Array.from({ length: n }, () => (Math.random() < pDel ? '-' : String(1 + rnd(99)))).join(' ');

  // ---------------------------------------------------------------- 1. parenthesis matching
  VIS.add({
    id: 'paren-match', sec: 12, order: 1, cat: 'Stack', title: 'Parenthesis matching ( ) [ ] { }',
    intro: 'Scan the expression from left to right. **Push** every opening bracket. On a closing bracket, the top of the stack must be its **partner**: pop it. At the end the stack must be **empty**. Used by compilers and editors to check brackets.',
    lang: 'cpp', file: 'brackets.cpp',
    head: '#include <iostream>\n#include <stack>\n#include <map>\n#include <string>\nusing namespace std;\n',
    code: `
bool isBalanced(const string &exp) {
    map<char, char> partner = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> stk;
    for (char c : exp) {
        if (c == '(' || c == '[' || c == '{')
            stk.push(c);
        else if (c == ')' || c == ']' || c == '}') {
            if (stk.empty() || stk.top() != partner[c])
                return false;
            stk.pop();
        }
    }
    return stk.empty();
}`,
    main: (inp) => `
int main() {
    string s = "${inp.exp}";
    cout << s << " -> " << (isBalanced(s) ? "balanced" : "NOT balanced") << endl;
    return 0;
}`,
    input: { exp: '{[a+b]*(c-d)}' },
    fields: [{ name: 'exp', type: 'text', label: 'Expression', maxLen: 15, pattern: '^[a-z0-9+*/()\\[\\]{}-]+$', hint: 'letters, digits, + - * / and brackets ( ) [ ] { } only' }],
    random() {
      const open = '([{', close = ')]}';
      const gen = (budget) => {               // a balanced string of about `budget` chars
        let s = '';
        while (s.length < budget) {
          if (budget - s.length >= 4 && Math.random() < 0.45) {
            const k = rnd(3);
            s += open[k] + gen(Math.min(budget - s.length - 2, 1 + rnd(5))) + close[k];
          } else s += pick('abcd+-*');
        }
        return s;
      };
      let s = gen(6 + rnd(7));
      const r = Math.random();
      const br = [...s].map((c, i) => ('()[]{}'.includes(c) ? i : -1)).filter((i) => i >= 0);
      if (r < 0.2 && br.length) { const i = pick(br); s = s.slice(0, i) + s.slice(i + 1); }          // drop one bracket
      else if (r < 0.4 && br.length) { const i = pick(br); const c = s[i]; const pool = open.includes(c) ? open : close; s = s.slice(0, i) + pick(pool.replace(c, '')) + s.slice(i + 1); } // wrong type
      else if (r < 0.5) s = pick(close) + s;                                                         // closing first
      return { exp: s.slice(0, 15) || 'a' };
    },
    trace({ exp }, t) {
      const A = [...exp], partner = { ')': '(', ']': '[', '}': '{' };
      const stk = [], at = [];                // at[k] = index in exp of the k-th stack item
      const done = new Set();                 // indices already matched
      const pic = (i, extra = {}) => {
        const cls = {};
        A.forEach((c, k) => { if (k < (i ?? A.length) && !'()[]{}'.includes(c)) cls[k] = 'dim'; });
        done.forEach((k) => { cls[k] = 'ok'; });
        at.forEach((k) => { cls[k] = 'mark'; });
        if (i != null && i < A.length) cls[i] = 'hl';
        Object.assign(cls, extra.a || {});
        return [
          t.array(A, { ptr: i != null && i < A.length ? { c: i } : {}, cls, title: `exp = "${exp}"` }),
          t.stack(stk, { keys: at.map((k) => 'b' + k), cls: extra.s || {}, title: 'stk' }),
        ];
      };
      const vars = (c) => ({ c: c === undefined ? '?' : ch(c), 'stk.top()': stk.length ? ch(stk[stk.length - 1]) : 'empty' });
      t.step(['map<char, char> partner', 'stack<char> stk;'], '`partner` gives the opening bracket for each closing one. **stk** starts empty.', vars(), pic(0));
      for (let i = 0; i < A.length; i++) {
        const c = A[i];
        if ('([{'.includes(c)) {
          stk.push(c); at.push(i);
          t.step(['for (char c : exp)', "if (c == '('", 'stk.push(c);'], `c = ${ch(c)} is an **opening** bracket: push it. It waits for its partner.`, vars(c), pic(i, { s: { [stk.length - 1]: 'new' } }));
        } else if (')]}'.includes(c)) {
          t.step(['for (char c : exp)', "else if (c == ')'"], `c = ${ch(c)} is a **closing** bracket. Its partner is partner[${ch(c)}] = ${ch(partner[c])}.`, { ...vars(c), 'partner[c]': ch(partner[c]) }, pic(i));
          if (!stk.length) {
            t.step('if (stk.empty() ||', `The stack is **empty**: there is no opening bracket for ${ch(c)}.`, { ...vars(c), 'partner[c]': ch(partner[c]) }, pic(i, { a: { [i]: 'bad' } }));
            t.print(`${exp} -> NOT balanced\n`);
            t.step('return false;', '**Not balanced**: return false.', vars(c), pic(i, { a: { [i]: 'bad' } }));
            return;
          }
          const top = stk[stk.length - 1];
          if (top !== partner[c]) {
            const last = stk.length - 1;
            t.step('if (stk.empty() ||', `The top is ${ch(top)} but ${ch(c)} needs ${ch(partner[c])}: **wrong type** of bracket.`, { ...vars(c), 'partner[c]': ch(partner[c]) }, pic(i, { a: { [i]: 'bad', [at[last]]: 'bad' }, s: { [last]: 'bad' } }));
            t.print(`${exp} -> NOT balanced\n`);
            t.step('return false;', '**Not balanced**: return false.', vars(c), pic(i, { a: { [i]: 'bad', [at[last]]: 'bad' }, s: { [last]: 'bad' } }));
            return;
          }
          t.step('if (stk.empty() ||', `The top is ${ch(top)} = partner[${ch(c)}]: they **match**.`, { ...vars(c), 'partner[c]': ch(partner[c]) }, pic(i, { a: { [i]: 'ok', [at[stk.length - 1]]: 'ok' }, s: { [stk.length - 1]: 'ok' } }));
          stk.pop(); done.add(at.pop()); done.add(i);
          t.step('stk.pop();', `Pop ${ch(top)}: this pair is closed.`, vars(c), pic(i, { a: { [i]: 'ok' } }));
        } else {
          t.step(['for (char c : exp)', "if (c == '('", "else if (c == ')'"], `c = ${ch(c)} is not a bracket: skip it.`, vars(c), pic(i));
        }
      }
      const ok = stk.length === 0;
      t.print(`${exp} -> ${ok ? 'balanced' : 'NOT balanced'}\n`);
      t.step('return stk.empty();', ok ? 'End of the string and the stack is **empty**: every bracket found its partner. **Balanced**.'
        : `End of the string but ${stk.length} opening bracket${stk.length > 1 ? 's are' : ' is'} still on the stack: **not balanced**.`,
      vars(), pic(null, { s: Object.fromEntries(stk.map((_, k) => [k, ok ? 'ok' : 'bad'])) }));
    },
    tips: [
      'Time **O(n)**, space **O(n)** in the worst case (all opening brackets).',
      'Three things can go wrong: a closing bracket with an **empty** stack, a **wrong type** on top (`{[}]`), or brackets **left over** at the end. Forgetting the last check is the classic bug.',
      'Counting brackets is not enough with three types: `{[}]` has equal counts but is wrong. The stack keeps the **order**.',
      'LeetCode 20 (Valid Parentheses) is exactly this function.',
    ],
  });

  // ---------------------------------------------------------------- 2. infix to postfix
  const LL_CHAR = `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    char data;
    struct Node *next;
} *top = NULL;

void push(char x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x;
    t->next = top;
    top = t;
}

char pop(void) {
    char x = -1;
    if (top) {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}
`;

  VIS.add({
    id: 'infix-postfix', sec: 12, order: 2, cat: 'Stack', title: 'Infix to postfix conversion',
    intro: 'Operands go straight to the postfix. An operator is **pushed** only if it is stronger than the operator on top of the stack; otherwise the top is **popped** to the postfix and we compare again. At the end the stack is emptied. Postfix needs no brackets and no precedence rules to evaluate.',
    file: 'intopost.c',
    head: LL_CHAR,
    code: `
int pre(char x) {
    if (x == '+' || x == '-') return 1;
    if (x == '*' || x == '/') return 2;
    return 0;
}

int isOperand(char x) {
    return !(x == '+' || x == '-' || x == '*' || x == '/');
}

char *convert(const char *infix) {
    int len = strlen(infix);
    char *postfix = (char *)malloc((len + 1) * sizeof(char));
    int i = 0, j = 0;
    while (infix[i] != '\\0') {
        if (isOperand(infix[i]))
            postfix[j++] = infix[i++];
        else {
            if (top == NULL || pre(infix[i]) > pre(top->data))
                push(infix[i++]);
            else
                postfix[j++] = pop();   // i does not move: compare again
        }
    }
    while (top != NULL)
        postfix[j++] = pop();
    postfix[j] = '\\0';
    return postfix;
}`,
    main: (inp) => `
int main(void) {
    const char *infix = "${inp.infix}";
    char *postfix = convert(infix);
    printf("%s  ->  %s\\n", infix, postfix);
    free(postfix);
    return 0;
}`,
    input: { infix: 'a+b*c-d/e' },
    fields: [{ name: 'infix', type: 'text', label: 'Infix', maxLen: 15, pattern: '^[a-z]([-+*/][a-z])*$', hint: 'single letters joined by + - * / (no brackets, no spaces), e.g. a+b*c-d' }],
    random() {
      const k = 2 + rnd(6);
      let s = 'a';
      for (let q = 1; q < k; q++) s += pick('+-*/') + 'abcdefghijklmnop'[q];
      return { infix: s };
    },
    trace({ infix }, t) {
      const len = infix.length;
      const IN = [...infix, '\\0'];
      const post = Array(len + 1).fill(null);
      const stk = [], sk = [];                // sk = keys (index in infix of each stacked operator)
      const pre = (x) => (x === '+' || x === '-' ? 1 : x === '*' || x === '/' ? 2 : 0);
      let i = 0, j = 0;
      const pic = (o = {}) => {
        const icls = {};
        for (let k = 0; k < i; k++) icls[k] = 'dim';
        icls[i] = 'hl';
        Object.assign(icls, o.i || {});
        const pcls = {};
        for (let k = 0; k < j; k++) pcls[k] = 'ok';
        Object.assign(pcls, o.p || {});
        return [
          t.array(IN, { ptr: { i }, cls: icls, title: 'infix' }),
          t.stack(stk, { keys: sk, cls: o.s || {}, title: 'Stack (operators)' }),
          t.array(post, { ptr: { j }, cls: pcls, title: 'postfix' }),
        ];
      };
      const vars = () => ({ i, j, 'infix[i]': i < len ? ch(infix[i]) : "'\\0'", top: stk.length ? ch(stk[stk.length - 1]) : null });
      t.step(['int len = strlen(infix);', 'char *postfix', 'int i = 0, j = 0;'], `len = **${len}**. postfix gets len + 1 = ${len + 1} chars (one more for '\\0'). i reads the infix, j writes the postfix.`, { len, ...vars() }, pic());
      while (i < len) {
        const c = infix[i];
        if (!'+-*/'.includes(c)) {
          post[j] = c; i++; j++;
          t.step(['while (infix[i] != ', 'if (isOperand(infix[i]))', 'postfix[j++] = infix[i++];'], `${ch(c)} is an **operand**: copy it straight to postfix[${j - 1}]. i and j both move on.`, vars(), pic({ i: { [i - 1]: 'ok' }, p: { [j - 1]: 'new' } }));
          continue;
        }
        const lines = ['while (infix[i] != ', 'if (isOperand(infix[i]))', 'if (top == NULL ||'];
        if (!stk.length) {
          t.step(lines, `${ch(c)} is an operator and the stack is **empty** (top == NULL): push it.`, vars(), pic());
        } else {
          const tp = stk[stk.length - 1];
          const win = pre(c) > pre(tp);
          t.step(lines, win ? `pre(${ch(c)}) = ${pre(c)} > pre(${ch(tp)}) = ${pre(tp)}: ${ch(c)} is **stronger** than the top, so it can wait on the stack.`
            : `pre(${ch(c)}) = ${pre(c)} ≤ pre(${ch(tp)}) = ${pre(tp)}: the top ${ch(tp)} is as strong or stronger, so it must be **written first**.`,
          vars(), pic({ s: { [stk.length - 1]: win ? 'hl' : 'bad' } }));
          if (!win) {
            post[j++] = stk.pop(); sk.pop();
            t.step('postfix[j++] = pop();   //', `Pop ${ch(tp)} to postfix[${j - 1}]. **i does not move**: ${ch(c)} is compared again with the new top.`, vars(), pic({ p: { [j - 1]: 'new' } }));
            continue;
          }
        }
        stk.push(c); sk.push('o' + i); i++;
        t.step('push(infix[i++]);', `Push ${ch(c)} and move i on.`, vars(), pic({ i: { [i - 1]: 'ok' }, s: { [stk.length - 1]: 'new' } }));
      }
      t.step('while (infix[i] != ', `infix[${i}] is '\\0': the whole infix has been read.`, vars(), pic());
      while (stk.length) {
        const tp = stk.pop(); sk.pop(); post[j++] = tp;
        t.step(['while (top != NULL)', 'postfix[j++] = pop();@2'], `The stack is not empty: pop ${ch(tp)} to postfix[${j - 1}].`, vars(), pic({ p: { [j - 1]: 'new' } }));
      }
      post[j] = '\\0';
      const res = post.slice(0, j).join('');
      t.step(['while (top != NULL)', "postfix[j] = '", 'return postfix;'], `Stack empty. End the string with '\\0' at postfix[${j}]. Result: **${res}**.`, vars(), pic({ p: { [j]: 'ok' } }));
      t.print(`${infix}  ->  ${res}\n`);
    },
    tips: [
      'Time **O(n)**: every operator is pushed once and popped once.',
      'Pop while the top has **greater or equal** precedence (`>` to push, so equal pops): this makes `a-b-c` become `ab-c-` (left to right).',
      'With brackets and `^` (right associative) you need two precedences per operator (inside / outside the stack): see the method 2 program in section 12.',
      'Interview: LeetCode 224 / 227 (Basic Calculator) use the same operator-stack idea.',
    ],
  });

  // ---------------------------------------------------------------- 3. evaluate postfix
  const evalCheck = (s) => {        // returns an error string or the result
    const st = [];
    for (const c of s) {
      if (!'+-*/'.includes(c)) { st.push(Number(c)); continue; }
      if (st.length < 2) return `'${c}' needs two operands on the stack: not a valid postfix`;
      const x2 = st.pop(), x1 = st.pop();
      if (c === '/' && x2 === 0) return 'division by zero';
      st.push(c === '+' ? x1 + x2 : c === '-' ? x1 - x2 : c === '*' ? x1 * x2 : Math.trunc(x1 / x2));
    }
    if (st.length !== 1) return `${st.length} values are left at the end: not a valid postfix (operands = operators + 1)`;
    return st[0];
  };

  VIS.add({
    id: 'eval-postfix', sec: 12, order: 3, cat: 'Stack', title: 'Evaluating a postfix expression',
    intro: 'Read the postfix from left to right. An operand is **pushed**. An operator **pops two** values (the first pop is the right operand x2, the second is the left operand x1), computes x1 op x2 and pushes the result. At the end the only value on the stack is the answer.',
    file: 'evalpost.c',
    head: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *top = NULL;

void push(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x;
    t->next = top;
    top = t;
}

int pop(void) {
    int x = -1;
    if (top) {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}
`,
    code: `
int isOperand(char x) {
    return !(x == '+' || x == '-' || x == '*' || x == '/');
}

int eval(const char *postfix) {
    for (int i = 0; postfix[i] != '\\0'; i++) {
        if (isOperand(postfix[i]))
            push(postfix[i] - '0');          // char digit → int
        else {
            int x2 = pop(), x1 = pop(), r = 0;
            switch (postfix[i]) {
                case '+': r = x1 + x2; break;
                case '-': r = x1 - x2; break;
                case '*': r = x1 * x2; break;
                case '/': r = x1 / x2; break;
            }
            push(r);
        }
    }
    return pop();
}`,
    main: (inp) => `
int main(void) {
    printf("%s = %d\\n", "${inp.postfix}", eval("${inp.postfix}"));
    return 0;
}`,
    input: { postfix: '35*62/+4-' },
    fields: [{ name: 'postfix', type: 'text', label: 'Postfix', maxLen: 15, pattern: '^[0-9+*/-]+$', hint: 'single digits 0–9 and + - * / only, no spaces, e.g. 35*62/+4-' }],
    validate: (inp) => { const r = evalCheck(inp.postfix); return typeof r === 'string' ? `Postfix: ${r}` : ''; },
    random() {
      for (;;) {
        const k = 2 + rnd(5);               // operands
        let s = String(rnd(10)), depth = 1, used = 1;
        while (used < k || depth > 1) {
          if (used < k && (depth < 2 || Math.random() < 0.5)) { s += rnd(10); depth++; used++; } else { s += pick('+-*/'); depth--; }
        }
        if (typeof evalCheck(s) === 'number') return { postfix: s };
      }
    },
    trace({ postfix }, t) {
      const P = [...postfix];
      const stk = [], keys = [];
      let kid = 0;
      const pic = (i, o = {}) => {
        const cls = {};
        for (let k = 0; k < (i ?? P.length); k++) cls[k] = 'dim';
        if (i != null) cls[i] = 'hl';
        return [
          t.array(P, { ptr: i != null ? { i } : {}, cls, title: 'postfix' }),
          t.stack(stk, { keys, cls: o.s || {}, title: 'Stack (values)', note: o.note || '' }),
        ];
      };
      for (let i = 0; i < P.length; i++) {
        const c = P[i];
        if (!'+-*/'.includes(c)) {
          stk.push(Number(c)); keys.push('v' + kid++);
          t.step(['for (int i = 0;', 'if (isOperand(postfix[i]))', "push(postfix[i] - '0');"], `postfix[${i}] = ${ch(c)} is an **operand**: ${ch(c)} − '0' = ${c}, push ${c}.`, { i, 'postfix[i]': ch(c) }, pic(i, { s: { [stk.length - 1]: 'new' } }));
          continue;
        }
        const x2 = stk.pop(); keys.pop();
        const x1 = stk.pop(); keys.pop();
        t.step(['for (int i = 0;', 'if (isOperand(postfix[i]))', 'int x2 = pop(), x1 = pop()'], `${ch(c)} is an **operator**: pop **x2 = ${x2}** first (the right operand), then **x1 = ${x1}**.`, { i, 'postfix[i]': ch(c), x1, x2, r: 0 }, pic(i, { note: `popped x1 = ${x1}, x2 = ${x2}` }));
        const r = c === '+' ? x1 + x2 : c === '-' ? x1 - x2 : c === '*' ? x1 * x2 : Math.trunc(x1 / x2);
        t.step(`case '${c}'`, `r = x1 ${c} x2 = ${x1} ${c} ${x2} = **${r}**${c === '/' && x1 % x2 !== 0 ? ' (integer division drops the fraction)' : ''}.`, { i, 'postfix[i]': ch(c), x1, x2, r }, pic(i, { note: `${x1} ${c} ${x2} = ${r}` }));
        stk.push(r); keys.push('v' + kid++);
        t.step('push(r);', `Push the result ${r}: it is an operand for the next operator.`, { i, 'postfix[i]': ch(c), x1, x2, r }, pic(i, { s: { [stk.length - 1]: 'new' } }));
      }
      const res = stk[0];
      t.step(['for (int i = 0;', 'return pop();'], `postfix[${P.length}] is '\\0': done. The one value left, **${res}**, is the answer.`, { i: P.length }, pic(null, { s: { 0: 'ok' } }));
      t.print(`${postfix} = ${res}\n`);
    },
    tips: [
      'Time **O(n)**, one pass; space O(n) for the stack.',
      'Order matters for `-` and `/`: the **first** pop is the **right** operand. `82/` is 8 / 2 = 4, not 2 / 8.',
      'A valid postfix has operands = operators + 1, and the stack never needs more values than it has.',
      'LeetCode 150 (Evaluate Reverse Polish Notation) is this function with multi-digit numbers.',
    ],
  });

  // ---------------------------------------------------------------- 4. circular queue
  VIS.add({
    id: 'circular-queue', sec: 13, order: 1, cat: 'Queue', title: 'Circular queue (array)',
    intro: '`rear` and `front` move forward with `% size`, so after the last cell they **wrap around** to 0 and the freed cells are used again. `front` always points to an empty cell just before the first element, so an array of size n holds at most **n − 1** elements: full when (rear + 1) % size == front.',
    file: 'circular.c',
    head: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Queue {\n    int size;\n    int front;\n    int rear;\n    int *Q;\n};\n',
    code: `
void create(struct Queue *q, int size) {
    q->size = size;
    q->front = q->rear = 0;
    q->Q = (int *)malloc(q->size * sizeof(int));
}

void enqueue(struct Queue *q, int x) {
    if ((q->rear + 1) % q->size == q->front)
        printf("Queue is full (cannot add %d)\\n", x);
    else {
        q->rear = (q->rear + 1) % q->size;
        q->Q[q->rear] = x;
    }
}

int dequeue(struct Queue *q) {
    int x = -1;
    if (q->front == q->rear)
        printf("Queue is empty\\n");
    else {
        q->front = (q->front + 1) % q->size;
        x = q->Q[q->front];
    }
    return x;
}

void display(struct Queue q) {
    int i = q.front;
    while (i != q.rear) {
        i = (i + 1) % q.size;
        printf("%d ", q.Q[i]);
    }
    printf("  (front=%d rear=%d)\\n", q.front, q.rear);
}`,
    main: (inp) => `
int main(void) {
    struct Queue q;
    create(&q, ${inp.size});
${parseOps(inp.ops).map((x) => (x === null ? '    printf("dequeued %d\\n", dequeue(&q));' : `    enqueue(&q, ${x});`)).join('\n')}
    display(q);
    free(q.Q);
    return 0;
}`,
    input: { size: 5, ops: '10 20 30 40 50 - - 60 70' },
    fields: [
      { name: 'size', type: 'int', label: 'Array size', min: 2, max: 8 },
      { name: 'ops', type: 'text', label: 'Operations', maxLen: 40, pattern: OPS_PATTERN, hint: OPS_HINT },
    ],
    validate: (inp) => (parseOps(inp.ops).length > 16 ? 'Operations: at most 16 (so the steps stay readable)' : ''),
    random() {
      const size = 3 + rnd(4);
      return { size, ops: randomOps(6 + rnd(8), Math.random() < 0.3 ? 0.6 : 0.35) };
    },
    trace({ size, ops }, t) {
      const n = size, Q = Array(n).fill(null);
      let front = 0, rear = 0;
      const count = () => (rear - front + n) % n;
      const inQ = () => { const s = new Set(); for (let i = front; i !== rear;) { i = (i + 1) % n; s.add(i); } return s; };
      const pic = (extra = {}) => {
        const cls = {}, live = inQ();
        Q.forEach((v, i) => { if (v !== null && !live.has(i)) cls[i] = 'dim'; });
        Object.assign(cls, extra);
        return [t.array(Q, { ptr: { front, rear }, cls, title: `Q (size = ${n}, holds at most ${n - 1})`, note: `${count()} element${count() === 1 ? '' : 's'} in the queue · grey = old value, not in the queue` })];
      };
      t.step(['q->size = size;', 'q->front = q->rear = 0;', 'q->Q = (int *)malloc'], `create(&q, ${n}): an array of ${n} ints, **front = rear = 0** means empty.`, { front, rear }, pic());
      for (const x of parseOps(ops)) {
        if (x !== null) {
          const nr = (rear + 1) % n;
          if (nr === front) {
            t.step('if ((q->rear + 1) % q->size == q->front)', `enqueue(${x}): (rear + 1) % size = (${rear} + 1) % ${n} = ${nr} == front: the queue is **full**.`, { x, front, rear }, pic({ [nr]: 'bad' }));
            t.print(`Queue is full (cannot add ${x})\n`);
            t.step('printf("Queue is full', `Print the message; ${x} is not added. Cell ${front} (front) must stay empty, so only ${n - 1} of ${n} cells are used.`, { x, front, rear }, pic({ [nr]: 'bad' }));
            continue;
          }
          t.step('if ((q->rear + 1) % q->size == q->front)', `enqueue(${x}): (rear + 1) % size = (${rear} + 1) % ${n} = ${nr} ≠ front ${front}: there is room.`, { x, front, rear }, pic({ [nr]: 'hl' }));
          const wrap = nr < rear;
          rear = nr; Q[rear] = x;
          t.step(['q->rear = (q->rear + 1) % q->size;', 'q->Q[q->rear] = x;'], `rear = **${rear}**${wrap ? ' (it **wrapped around** to the start)' : ''}. Store ${x} in Q[${rear}].`, { x, front, rear }, pic({ [rear]: 'new' }));
        } else {
          if (front === rear) {
            t.step('if (q->front == q->rear)', `dequeue(): front == rear == ${front}: the queue is **empty**.`, { x: -1, front, rear }, pic());
            t.print('Queue is empty\n');
            t.step('printf("Queue is empty', 'Print the message.', { x: -1, front, rear }, pic());
            t.print('dequeued -1\n');
            t.step('return x;', 'Return x = −1; main prints "dequeued -1".', { x: -1, front, rear }, pic());
            continue;
          }
          t.step('if (q->front == q->rear)', `dequeue(): front ${front} ≠ rear ${rear}: there is something to take.`, { x: -1, front, rear }, pic());
          const wrap = (front + 1) % n === 0;
          front = (front + 1) % n;
          const v = Q[front];
          t.print(`dequeued ${v}\n`);
          t.step(['q->front = (q->front + 1) % q->size;', 'x = q->Q[q->front];', 'return x;'], `front = **${front}**${wrap ? ' (wrapped around)' : ''}; x = Q[${front}] = **${v}**. The value stays in memory but is no longer in the queue.`, { x: v, front, rear }, pic({ [front]: 'bad' }));
        }
      }
      let i = front;
      const shown = [];
      t.step('int i = q.front;', `display(): start at i = front = ${i}; the first element is one cell after it.`, { i, front, rear }, pic());
      while (i !== rear) {
        i = (i + 1) % n;
        shown.push(Q[i]);
        t.print(`${Q[i]} `);
        t.step(['while (i != q.rear)', 'i = (i + 1) % q.size;', 'printf("%d ", q.Q[i]);'], `i = ${i}: print ${Q[i]}.`, { i, front, rear }, pic({ [i]: 'ok' }));
      }
      t.print(`  (front=${front} rear=${rear})\n`);
      t.step(['while (i != q.rear)', 'printf("  (front='], shown.length ? `i == rear: all ${shown.length} element${shown.length > 1 ? 's' : ''} printed (${shown.join(' ')}).` : 'i == rear at once: the queue is empty, nothing to print.', { i, front, rear }, pic());
    },
    tips: [
      'enqueue and dequeue are **O(1)**; no shifting, and freed cells are reused (fixes the drawback of the simple array queue).',
      'Empty: `front == rear`. Full: `(rear + 1) % size == front`. One cell is wasted so these two tests are different.',
      'A common variant keeps a `count` instead and uses all n cells. LeetCode 622 (Design Circular Queue).',
    ],
  });

  // ---------------------------------------------------------------- 5. queue using two stacks
  VIS.add({
    id: 'queue-two-stacks', sec: 13, order: 2, cat: 'Queue', title: 'Queue using two stacks',
    intro: 'Enqueue always pushes on **S1**. Dequeue pops from **S2**; only when S2 is empty, every element of S1 is moved to S2, which **reverses** their order so the oldest one is on top. Each element is moved at most once.',
    lang: 'cpp', file: 'queue2stacks.cpp',
    head: '#include <iostream>\n#include <stack>\nusing namespace std;\n',
    code: `
class Queue {
    stack<int> s1, s2;
public:
    void enqueue(int x) { s1.push(x); }
    int dequeue() {
        if (s2.empty()) {
            if (s1.empty()) { cout << "Queue is empty" << endl; return -1; }
            while (!s1.empty()) { s2.push(s1.top()); s1.pop(); }
        }
        int x = s2.top();
        s2.pop();
        return x;
    }
};`,
    main: (inp) => `
int main() {
    Queue q;
${parseOps(inp.ops).map((x) => (x === null ? '    cout << q.dequeue() << endl;' : `    q.enqueue(${x});`)).join('\n')}
    return 0;
}`,
    input: { ops: '6 3 9 5 - 4 2 - - - - -' },
    fields: [{ name: 'ops', type: 'text', label: 'Operations', maxLen: 40, pattern: OPS_PATTERN, hint: OPS_HINT }],
    validate: (inp) => (parseOps(inp.ops).length > 16 ? 'Operations: at most 16 (so the steps stay readable)' : ''),
    random() { return { ops: randomOps(6 + rnd(8), 0.45) }; },
    trace({ ops }, t) {
      const s1 = [], k1 = [], s2 = [], k2 = [];
      let kid = 0;
      const pic = (o = {}) => [
        t.stack(s1, { keys: k1, cls: o.s1 || {}, title: 'S1 (enqueue side)' }),
        t.stack(s2, { keys: k2, cls: o.s2 || {}, title: 'S2 (dequeue side)' }),
        t.array([...s2].reverse().concat(s1), { title: 'Queue order: front → rear', note: s1.length + s2.length ? '' : 'empty' }),
      ];
      const vars = (o = {}) => ({ ...o, 's1.size()': s1.length, 's2.size()': s2.length });
      for (const x of parseOps(ops)) {
        if (x !== null) {
          s1.push(x); k1.push('e' + kid++);
          t.step('void enqueue(int x)', `enqueue(${x}): just push ${x} on **S1**. O(1).`, vars({ x }), pic({ s1: { [s1.length - 1]: 'new' } }));
          continue;
        }
        if (s2.length) {
          t.step('if (s2.empty())', `dequeue(): S2 is not empty: its top ${s2[s2.length - 1]} is the **oldest** element. No moving needed.`, vars(), pic({ s2: { [s2.length - 1]: 'hl' } }));
        } else {
          t.step('if (s2.empty())', 'dequeue(): S2 is **empty**, so S2 must be refilled from S1 first.', vars(), pic());
          if (!s1.length) {
            t.print('Queue is empty\n');
            t.print('-1\n');
            t.step('if (s1.empty())', 'S1 is empty too: the queue is **empty**. Print the message and return −1 (main prints -1).', vars({ x: -1 }), pic());
            continue;
          }
          t.step('if (s1.empty())', `S1 has ${s1.length} element${s1.length > 1 ? 's' : ''}: move them all to S2.`, vars(), pic());
          while (s1.length) {
            const v = s1.pop(); k1.pop();
            s2.push(v); k2.push('e' + kid++);
            t.step('while (!s1.empty())', `Move the top of S1, **${v}**, to S2.${s1.length ? '' : ' S1 is empty now: the order is reversed, the oldest is on top of S2.'}`, vars(), pic({ s2: { [s2.length - 1]: 'new' } }));
          }
        }
        const v = s2.pop(); k2.pop();
        t.print(`${v}\n`);
        t.step(['int x = s2.top();', 's2.pop();', 'return x;'], `x = top of S2 = **${v}**. Pop it and return it (main prints ${v}).`, vars({ x: v }), pic());
      }
    },
    tips: [
      'enqueue is O(1). One dequeue can be O(n), but each element is moved from S1 to S2 only once, so the **amortized** cost is **O(1)**.',
      'Move elements only when S2 is **empty**; moving while S2 still has elements breaks the FIFO order.',
      'Classic interview question: LeetCode 232 (Implement Queue using Stacks). The reverse one is LeetCode 225.',
    ],
  });
})();
