#include <stdio.h>
#include <stdlib.h>

struct Node {
    struct Node *lchild;
    int data;
    struct Node *rchild;
};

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
}

void Inorder(struct Node *p) {
    if (p) { Inorder(p->lchild); printf("%d ", p->data); Inorder(p->rchild); }
}
void Preorder(struct Node *p) {
    if (p) { printf("%d ", p->data); Preorder(p->lchild); Preorder(p->rchild); }
}

int main(void) {
    struct Node *root = NULL;
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 35, 45};
    for (int i = 0; i < 9; i++) root = RInsert(root, keys[i]);
    printf("pre : "); Preorder(root); printf("\n");

    root = Delete(root, 50);   // two children: left is taller → predecessor 45
    printf("del 50 → pre: "); Preorder(root); printf("\n");
    root = Delete(root, 20);   // leaf
    printf("del 20 → pre: "); Preorder(root); printf("\n");
    root = Delete(root, 30);   // now has only a right child (40)
    printf("del 30 → pre: "); Preorder(root); printf("\n");
    root = Delete(root, 99);   // not present: nothing changes
    printf("in  : "); Inorder(root); printf("\n");

    // Bari's "extreme case": 50 10 40 20 30 is a zig-zag chain
    struct Node *z = NULL;
    int zk[] = {50, 10, 40, 20, 30};
    for (int i = 0; i < 5; i++) z = RInsert(z, zk[i]);
    z = Delete(z, 50);         // 40 copied up, then 30 copied up, leaf 30 freed
    printf("chain del 50 → pre: "); Preorder(z); printf("\n");
    return 0;
}
