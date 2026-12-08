#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *lchild; int data; struct Node *rchild; };
struct Node *newNode(int x, struct Node *l, struct Node *r) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x; t->lchild = l; t->rchild = r;
    return t;
}

int count(struct Node *p) {
    if (p == NULL) return 0;
    return count(p->lchild) + count(p->rchild) + 1;
}
int sum(struct Node *p) {
    if (p == NULL) return 0;
    return sum(p->lchild) + sum(p->rchild) + p->data;
}
int height(struct Node *p) {               // number of levels; height in edges = this - 1
    int x, y;
    if (p == NULL) return 0;
    x = height(p->lchild);
    y = height(p->rchild);
    return x > y ? x + 1 : y + 1;
}
int countLeaf(struct Node *p) {
    if (p == NULL) return 0;
    int x = countLeaf(p->lchild), y = countLeaf(p->rchild);
    if (!p->lchild && !p->rchild) return x + y + 1;
    return x + y;
}
int countDeg2(struct Node *p) {
    if (p == NULL) return 0;
    int x = countDeg2(p->lchild), y = countDeg2(p->rchild);
    if (p->lchild && p->rchild) return x + y + 1;
    return x + y;
}
int countDeg1(struct Node *p) {
    if (p == NULL) return 0;
    int x = countDeg1(p->lchild), y = countDeg1(p->rchild);
    if ((p->lchild != NULL) ^ (p->rchild != NULL)) return x + y + 1;
    return x + y;
}

int main(void) {
    // tree T: 8(3(4, 9(-, 6)), 5(-, 2(7, -)))
    struct Node *root =
        newNode(8,
            newNode(3, newNode(4, NULL, NULL), newNode(9, NULL, newNode(6, NULL, NULL))),
            newNode(5, NULL, newNode(2, newNode(7, NULL, NULL), NULL)));
    printf("count  = %d\n", count(root));
    printf("sum    = %d\n", sum(root));
    printf("height = %d levels (%d in edges)\n", height(root), height(root) - 1);
    printf("leaves = %d\n", countLeaf(root));
    printf("deg2   = %d   (leaves = deg2 + 1)\n", countDeg2(root));
    printf("deg1   = %d\n", countDeg1(root));
    return 0;
}
