#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; } *first = NULL;

void create(int A[], int n) {
    struct Node *t, *last;
    first = malloc(sizeof(struct Node));
    first->data = A[0]; first->next = NULL; last = first;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = NULL;
        last->next = t; last = t;
    }
}
void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\n");
}
int count(struct Node *p) { int c = 0; while (p) { c++; p = p->next; } return c; }

void Reverse1(struct Node *p) {          // array: reverse elements
    int *A = malloc(sizeof(int) * count(p)), i = 0;
    struct Node *q = p;
    while (q) { A[i++] = q->data; q = q->next; }
    q = p; i--;
    while (q) { q->data = A[i--]; q = q->next; }
    free(A);
}

void Reverse2(struct Node *p) {          // sliding pointers: reverse links
    struct Node *q = NULL, *r = NULL;
    while (p) {
        r = q;
        q = p;
        p = p->next;
        q->next = r;
    }
    first = q;
}

void Reverse3(struct Node *q, struct Node *p) {   // recursion: call as Reverse3(NULL, first)
    if (p) {
        Reverse3(p, p->next);
        p->next = q;
    } else {
        first = q;
    }
}

int main(void) {
    int A[] = {8, 3, 7, 12, 9};
    create(A, 5);
    Reverse1(first);          Display(first);
    Reverse2(first);          Display(first);
    Reverse3(NULL, first);    Display(first);
    return 0;
}
