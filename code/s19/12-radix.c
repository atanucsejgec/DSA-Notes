#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

void Insert(struct Node **bin, int x) {        /* at the end */
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    if (*bin == NULL) { *bin = t; return; }
    struct Node *p = *bin;
    while (p->next) p = p->next;
    p->next = t;
}

int Delete(struct Node **bin) {                /* from the front */
    struct Node *p = *bin;
    int x = p->data;
    *bin = p->next;
    free(p);
    return x;
}

void RadixSort(int A[], int n) {
    int max = A[0];
    for (int i = 1; i < n; i++) if (A[i] > max) max = A[i];

    struct Node *Bins[10] = {NULL};             /* one bin per digit 0..9 */
    int pass = 1;
    for (int exp = 1; max / exp > 0; exp *= 10, pass++) {
        for (int i = 0; i < n; i++)
            Insert(&Bins[(A[i] / exp) % 10], A[i]);
        int j = 0;
        for (int d = 0; d < 10; d++)
            while (Bins[d]) A[j++] = Delete(&Bins[d]);
        printf("pass %d (digit %d): ", pass, exp);
        for (int i = 0; i < n; i++) printf("%d ", A[i]);
        printf("\n");
    }
}

int main(void) {
    int A[] = {237, 146, 259, 348, 152, 163, 235, 48, 36, 62};
    RadixSort(A, 10);
    return 0;
}
