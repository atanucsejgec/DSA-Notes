#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *lchild; int data; struct Node *rchild; };
struct Node *nn(int x, struct Node *l, struct Node *r) {
    struct Node *t = malloc(sizeof *t);
    t->data = x; t->lchild = l; t->rchild = r;
    return t;
}
void inorder(struct Node *p) { if (p) { inorder(p->lchild); printf("%d ", p->data); inorder(p->rchild); } }

void mirror(struct Node *p) {
    if (p == NULL) return;
    struct Node *t = p->lchild;      // swap children (any order of visiting works)
    p->lchild = p->rchild;
    p->rchild = t;
    mirror(p->lchild);
    mirror(p->rchild);
}

int main(void) {
    struct Node *root = nn(8, nn(3, nn(4, NULL, NULL), nn(9, NULL, nn(6, NULL, NULL))),
                              nn(5, NULL, nn(2, nn(7, NULL, NULL), NULL)));
    inorder(root); printf("\n");
    mirror(root);
    inorder(root); printf("\n");
    return 0;
}
