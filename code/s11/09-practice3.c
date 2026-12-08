#include <stdio.h>
#include <stdlib.h>

struct Node { int col, val; struct Node *next; };

void append(struct Node **head, struct Node **last, int col, int val) {
    struct Node *t = malloc(sizeof(struct Node));
    t->col = col; t->val = val; t->next = NULL;
    if (*head == NULL) *head = *last = t;
    else { (*last)->next = t; *last = t; }
}

int main(void) {
    enum { M = 2, N = 3 };
    int D[M][N] = {{1, 0, 2}, {0, 3, 0}};
    struct Node *A[M] = {NULL}, *T[N] = {NULL}, *lastT[N] = {NULL};
    for (int i = 0; i < M; i++) {
        struct Node *last = NULL;
        for (int j = 0; j < N; j++) if (D[i][j]) append(&A[i], &last, j, D[i][j]);
    }
    for (int i = 0; i < M; i++)
        for (struct Node *p = A[i]; p; p = p->next)
            append(&T[p->col], &lastT[p->col], i, p->val);
    for (int i = 0; i < N; i++) {
        struct Node *p = T[i];
        for (int j = 0; j < M; j++) {
            if (p && p->col == j) { printf("%d ", p->val); p = p->next; }
            else printf("0 ");
        }
        printf("\n");
    }
    return 0;
}
