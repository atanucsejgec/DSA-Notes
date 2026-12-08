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

int Delete(int pos) {
    struct Node *p, *q = NULL;
    int x = -1;
    if (pos < 1 || pos > count(first)) return -1;
    if (pos == 1) {
        p = first;
        first = first->next;
        x = p->data;
        free(p);
    } else {
        p = first;
        for (int i = 0; i < pos - 1; i++) { q = p; p = p->next; }
        q->next = p->next;
        x = p->data;
        free(p);
    }
    return x;
}

int main(void) {
    int A[] = {8, 3, 7, 12, 9};
    create(A, 5);
    printf("deleted %d: ", Delete(3)); Display(first);
    printf("deleted %d: ", Delete(1)); Display(first);
    printf("deleted %d: ", Delete(3)); Display(first);
    printf("deleted %d (bad pos)\n", Delete(9));
    return 0;
}
