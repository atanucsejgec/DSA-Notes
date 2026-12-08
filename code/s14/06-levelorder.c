#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *lchild; int data; struct Node *rchild; };
struct Node *newNode(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x; t->lchild = t->rchild = NULL;
    return t;
}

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
    printf("\n");
}

int main(void) {
    // build T by hand with pointers
    struct Node *r = newNode(8);
    r->lchild = newNode(3);             r->rchild = newNode(5);
    r->lchild->lchild = newNode(4);     r->lchild->rchild = newNode(9);
    r->lchild->rchild->rchild = newNode(6);
    r->rchild->rchild = newNode(2);     r->rchild->rchild->lchild = newNode(7);
    levelorder(r);
    return 0;
}
