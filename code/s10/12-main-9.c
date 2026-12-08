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

int isLoop(struct Node *f) {
    struct Node *p = f, *q = f;
    do {
        p = p->next;
        q = q->next;
        q = q ? q->next : q;
    } while (p && q && p != q);
    return (p && p == q) ? 1 : 0;   // met on a real node: loop; reached NULL: linear
}

int main(void) {
    int A[] = {8, 3, 7, 12, 9};
    create(A, 5);
    printf("loop? %d\n", isLoop(first));

    struct Node *t1 = first->next, *t2 = first;      // make a loop: last -> 2nd node
    while (t2->next) t2 = t2->next;
    t2->next = t1;
    printf("loop? %d\n", isLoop(first));
    return 0;
}
