#include <stdio.h>
#include <stdlib.h>

#define M 5
#define N 6

struct Node { int col, val; struct Node *next; };

// append (col, val) at the end of a row list, using a last pointer
void append(struct Node **head, struct Node **last, int col, int val) {
    struct Node *t = malloc(sizeof(struct Node));
    t->col = col; t->val = val; t->next = NULL;
    if (*head == NULL) *head = *last = t;
    else { (*last)->next = t; *last = t; }
}

// build the array of lists from a normal 2D matrix
void create(struct Node *A[], int D[M][N]) {
    for (int i = 0; i < M; i++) {
        struct Node *last = NULL;
        A[i] = NULL;
        for (int j = 0; j < N; j++)
            if (D[i][j] != 0) append(&A[i], &last, j, D[i][j]);
    }
}

void display(struct Node *A[]) {
    for (int i = 0; i < M; i++) {
        struct Node *p = A[i];
        for (int j = 0; j < N; j++) {
            if (p && p->col == j) { printf("%3d", p->val); p = p->next; }
            else printf("%3d", 0);
        }
        printf("\n");
    }
}

void add(struct Node *A[], struct Node *B[], struct Node *C[]) {
    for (int i = 0; i < M; i++) {
        struct Node *p = A[i], *q = B[i], *last = NULL;
        C[i] = NULL;
        while (p && q) {
            if (p->col < q->col)      { append(&C[i], &last, p->col, p->val); p = p->next; }
            else if (q->col < p->col) { append(&C[i], &last, q->col, q->val); q = q->next; }
            else {
                if (p->val + q->val != 0) append(&C[i], &last, p->col, p->val + q->val);
                p = p->next; q = q->next;
            }
        }
        for (; p; p = p->next) append(&C[i], &last, p->col, p->val);
        for (; q; q = q->next) append(&C[i], &last, q->col, q->val);
    }
}

int main(void) {
    int D1[M][N] = {{0,0,0,8,0,0}, {0,0,0,0,0,9}, {0,7,0,0,0,0}, {5,0,0,0,2,0}, {0,0,3,0,0,4}};
    int D2[M][N] = {{0,1,0,2,0,0}, {0,0,0,0,0,-9}, {0,0,0,0,0,0}, {0,0,6,0,0,0}, {1,0,0,0,0,1}};
    struct Node *A[M], *B[M], *C[M];
    create(A, D1); create(B, D2);
    add(A, B, C);
    printf("A:\n"); display(A);
    printf("A + B:\n"); display(C);
    return 0;
}
