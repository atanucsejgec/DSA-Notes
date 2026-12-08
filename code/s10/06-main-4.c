#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; } *first = NULL, *last = NULL;

void Display(struct Node *p) {
    while (p) { printf("%d ", p->data); p = p->next; }
    printf("\n");
}
int count(struct Node *p) { int c = 0; while (p) { c++; p = p->next; } return c; }

void Insert(struct Node *p, int pos, int x) {   // p = first
    if (pos < 0 || pos > count(p)) return;      // invalid position
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    if (pos == 0) {
        t->next = first;
        first = t;
    } else {
        for (int i = 0; i < pos - 1; i++) p = p->next;
        t->next = p->next;
        p->next = t;
    }
}

void InsertLast(int x) {
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x; t->next = NULL;
    if (first == NULL) first = last = t;
    else { last->next = t; last = t; }
}

void SortedInsert(int x) {
    struct Node *t = malloc(sizeof(struct Node)), *p = first, *q = NULL;
    t->data = x; t->next = NULL;
    while (p && p->data < x) { q = p; p = p->next; }
    if (q == NULL) { t->next = first; first = t; }   // new smallest (or empty list)
    else { t->next = q->next; q->next = t; }
}

void FreeAll(void) {
    while (first) { struct Node *p = first; first = first->next; free(p); }
    last = NULL;
}

int main(void) {
    Insert(first, 0, 10);   // empty list -> first node
    Insert(first, 1, 20);
    Insert(first, 0, 5);
    Insert(first, 2, 15);
    Display(first);
    FreeAll();

    InsertLast(1); InsertLast(2); InsertLast(3);
    Display(first);
    FreeAll();

    int B[] = {20, 10, 25, 15, 18};
    for (int i = 0; i < 5; i++) SortedInsert(B[i]);
    Display(first);
    return 0;
}
