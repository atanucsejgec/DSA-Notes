#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

struct Node { struct Node *lchild; int data; struct Node *rchild; };

struct Node *newNode(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x; t->lchild = t->rchild = NULL;
    return t;
}

// build from level-order array (-1 = no child), same loop as create() but no scanf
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
}

// ---- a stack of intptr_t (big enough to hold an address, may be negative) ----
intptr_t st[100]; int top = -1;
void push(intptr_t x) { st[++top] = x; }
intptr_t pop(void)    { return st[top--]; }
int empty(void)       { return top == -1; }

void iPreorder(struct Node *t) {
    while (t || !empty()) {
        if (t) { printf("%d ", t->data); push((intptr_t)t); t = t->lchild; }
        else   { t = (struct Node *)pop(); t = t->rchild; }
    }
    printf("\n");
}

void iInorder(struct Node *t) {
    while (t || !empty()) {
        if (t) { push((intptr_t)t); t = t->lchild; }
        else   { t = (struct Node *)pop(); printf("%d ", t->data); t = t->rchild; }
    }
    printf("\n");
}

void iPostorder(struct Node *t) {
    intptr_t temp;
    while (t || !empty()) {
        if (t) { push((intptr_t)t); t = t->lchild; }
        else {
            temp = pop();
            if (temp > 0) {                 // first time back: go right, remember with minus
                push(-temp);
                t = ((struct Node *)temp)->rchild;
            } else {                        // second time: both subtrees done
                printf("%d ", ((struct Node *)(-temp))->data);
                t = NULL;
            }
        }
    }
    printf("\n");
}

int main(void) {
    int A[] = {8, 3, 5, 4, 9, -1, 2, -1, -1, -1, 6, 7, -1};
    struct Node *root = build(A, sizeof(A) / sizeof(A[0]));
    printf("iterative pre : "); iPreorder(root);
    printf("iterative in  : "); iInorder(root);
    printf("iterative post: "); iPostorder(root);
    return 0;
}
