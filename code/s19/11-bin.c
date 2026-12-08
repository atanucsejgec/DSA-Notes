#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

/* insert at the END of bin list (keeps equal keys in order = stable) */
void Insert(struct Node **bin, int x) {
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    if (*bin == NULL) { *bin = t; return; }
    struct Node *p = *bin;
    while (p->next) p = p->next;
    p->next = t;
}

/* delete from the FRONT of bin list */
int Delete(struct Node **bin) {
    struct Node *p = *bin;
    int x = p->data;
    *bin = p->next;
    free(p);
    return x;
}

void BinSort(int A[], int n) {
    int max = A[0];
    for (int i = 1; i < n; i++) if (A[i] > max) max = A[i];

    struct Node **Bins = calloc(max + 1, sizeof(struct Node *));
    for (int i = 0; i < n; i++)
        Insert(&Bins[A[i]], A[i]);        /* value v goes to bin v */

    int i = 0, j = 0;
    while (i < max + 1) {
        while (Bins[i] != NULL)
            A[j++] = Delete(&Bins[i]);
        i++;
    }
    free(Bins);
}

int main(void) {
    int A[] = {6, 8, 3, 10, 15, 6, 9, 12, 6, 3};
    int n = sizeof(A) / sizeof(A[0]);
    BinSort(A, n);
    printf("sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
