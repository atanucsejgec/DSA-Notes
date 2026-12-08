#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *l; int data; struct Node *r; };

struct Node *ins(struct Node *p, int k) {
    if (!p) {
        p = malloc(sizeof *p);
        p->data = k; p->l = p->r = NULL;
    } else if (k < p->data) p->l = ins(p->l, k);
    else if (k > p->data)   p->r = ins(p->r, k);
    return p;
}

// inorder, counting down k; stores the answer when k hits 0
void kth(struct Node *p, int *k, int *ans) {
    if (!p || *k <= 0) return;
    kth(p->l, k, ans);
    if (--*k == 0) *ans = p->data;
    kth(p->r, k, ans);
}

int main(void) {
    int a[] = {9, 15, 5, 20, 16, 8, 12, 3, 6};
    struct Node *root = NULL, *t;
    for (int i = 0; i < 9; i++) root = ins(root, a[i]);

    for (t = root; t->l; t = t->l) ;          // min = leftmost
    printf("min = %d\n", t->data);
    for (t = root; t->r; t = t->r) ;          // max = rightmost
    printf("max = %d\n", t->data);

    int k = 3, ans = -1;
    kth(root, &k, &ans);
    printf("3rd smallest = %d\n", ans);
    return 0;
}
