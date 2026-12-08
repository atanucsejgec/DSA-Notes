#include <stdio.h>
#include <stdlib.h>

struct Node {
    struct Node *lchild;
    int data;
    struct Node *rchild;
} *root = NULL;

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
}

struct Node *Search(int key) {
    struct Node *t = root;
    while (t != NULL) {
        if (key == t->data)     return t;
        else if (key < t->data) t = t->lchild;
        else                    t = t->rchild;
    }
    return NULL;
}

int main(void) {
    int keys[] = {9, 15, 5, 20, 16, 8, 12, 3, 6};
    for (int i = 0; i < 9; i++) Insert(keys[i]);
    Insert(15);                               // duplicate, ignored
    Inorder(root);
    printf("\n");

    int q[] = {12, 7};
    for (int i = 0; i < 2; i++) {
        struct Node *f = Search(q[i]);
        if (f) printf("%d found\n", f->data);
        else   printf("%d not found\n", q[i]);
    }
    return 0;
}
