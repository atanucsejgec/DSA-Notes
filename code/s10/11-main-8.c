#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

struct Node *create(int A[], int n) {        // returns the head
    struct Node *head, *t, *last;
    head = malloc(sizeof(struct Node));
    head->data = A[0]; head->next = NULL; last = head;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = NULL;
        last->next = t; last = t;
    }
    return head;
}
void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\n");
}

struct Node *Concat(struct Node *p, struct Node *q) {
    struct Node *head = p;
    while (p->next) p = p->next;
    p->next = q;
    return head;
}

struct Node *Merge(struct Node *p, struct Node *q) {
    struct Node *third, *last;
    if (p->data < q->data) { third = last = p; p = p->next; }
    else                   { third = last = q; q = q->next; }
    last->next = NULL;
    while (p && q) {
        if (p->data < q->data) { last->next = p; last = p; p = p->next; }
        else                   { last->next = q; last = q; q = q->next; }
        last->next = NULL;
    }
    if (p) last->next = p;
    else   last->next = q;
    return third;
}

int main(void) {
    int A[] = {1, 2, 3}, B[] = {7, 8};
    Display(Concat(create(A, 3), create(B, 2)));

    int C[] = {2, 10, 25, 40}, D[] = {8, 15, 30};
    Display(Merge(create(C, 4), create(D, 3)));
    return 0;
}
