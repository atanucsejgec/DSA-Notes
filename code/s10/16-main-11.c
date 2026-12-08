#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *prev; int data; struct Node *next; } *first = NULL;

void create(int A[], int n) {
    struct Node *t, *last;
    first = malloc(sizeof(struct Node));
    first->data = A[0];
    first->prev = first->next = NULL;
    last = first;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i];
        t->next = last->next;   // NULL
        t->prev = last;
        last->next = t;
        last = t;
    }
}

void Display(struct Node *p) {
    while (p) {
        printf("%d", p->data);
        p = p->next;
        if (p) printf(" <-> ");
    }
    printf("\n");
}

int Length(struct Node *p) { int len = 0; while (p) { len++; p = p->next; } return len; }

void Insert(int pos, int x) {
    struct Node *t, *p = first;
    if (pos < 0 || pos > Length(first)) return;
    t = malloc(sizeof(struct Node));
    t->data = x;
    if (pos == 0) {
        t->prev = NULL;
        t->next = first;
        if (first) first->prev = t;
        first = t;
    } else {
        for (int i = 0; i < pos - 1; i++) p = p->next;
        t->next = p->next;
        t->prev = p;
        if (p->next) p->next->prev = t;
        p->next = t;
    }
}

int Delete(int pos) {
    struct Node *p = first;
    int x;
    if (pos < 1 || pos > Length(first)) return -1;
    if (pos == 1) {
        first = first->next;
        if (first) first->prev = NULL;
    } else {
        for (int i = 0; i < pos - 1; i++) p = p->next;
        p->prev->next = p->next;
        if (p->next) p->next->prev = p->prev;
    }
    x = p->data;
    free(p);
    return x;
}

void Reverse(void) {
    struct Node *p = first, *temp;
    while (p) {
        temp = p->next;         // swap the two links
        p->next = p->prev;
        p->prev = temp;
        p = p->prev;            // = old next
        if (p != NULL && p->next == NULL) first = p;
    }
}

int main(void) {
    int A[] = {10, 20, 30, 40};
    create(A, 4);
    Display(first);
    Insert(0, 5);  Insert(3, 25);  Insert(6, 50);
    Display(first);
    printf("deleted %d and %d\n", Delete(1), Delete(3));
    Display(first);
    Reverse();
    Display(first);
    return 0;
}
