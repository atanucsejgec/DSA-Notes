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
void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\n");
}

int isSorted(struct Node *p) {
    int x = INT_MIN;
    while (p) {
        if (p->data < x) return 0;
        x = p->data;
        p = p->next;
    }
    return 1;
}

void RemoveDuplicate(struct Node *p) {
    struct Node *q = p->next;
    while (q != NULL) {
        if (p->data != q->data) {
            p = q;
            q = q->next;
        } else {
            p->next = q->next;
            free(q);
            q = p->next;
        }
    }
}

int main(void) {
    int A[] = {3, 5, 5, 8, 8, 8};
    create(A, 6);
    printf("sorted? %d\n", isSorted(first));
    RemoveDuplicate(first);
    Display(first);
    first->next->data = 1;   // break the order: 3 1 8
    printf("sorted? %d\n", isSorted(first));
    return 0;
}
