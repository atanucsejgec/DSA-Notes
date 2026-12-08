#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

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

int count(struct Node *p) {
    int c = 0;
    while (p) { c++; p = p->next; }
    return c;
}
int Rcount(struct Node *p) {
    return p == NULL ? 0 : Rcount(p->next) + 1;
}

int sum(struct Node *p) {
    int s = 0;
    while (p) { s += p->data; p = p->next; }
    return s;
}
int Rsum(struct Node *p) {
    return p == NULL ? 0 : Rsum(p->next) + p->data;
}

int Max(struct Node *p) {
    int m = INT_MIN;
    while (p) {
        if (p->data > m) m = p->data;
        p = p->next;
    }
    return m;
}
int RMax(struct Node *p) {
    if (p == NULL) return INT_MIN;
    int x = RMax(p->next);
    return x > p->data ? x : p->data;
}

int main(void) {
    int A[] = {3, 5, 7, 10, 25, 8, 32, 2};
    create(A, 8);
    printf("count %d %d\n", count(first), Rcount(first));
    printf("sum   %d %d\n", sum(first), Rsum(first));
    printf("max   %d %d\n", Max(first), RMax(first));
    return 0;
}
