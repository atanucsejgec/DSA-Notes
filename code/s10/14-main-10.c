#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; } *Head = NULL;

void create(int A[], int n) {
    struct Node *t, *last;
    Head = malloc(sizeof(struct Node));
    Head->data = A[0];
    Head->next = Head;          // points to itself
    last = Head;
    for (int i = 1; i < n; i++) {
        t = malloc(sizeof(struct Node));
        t->data = A[i];
        t->next = last->next;   // = Head
        last->next = t;
        last = t;
    }
}

void Display(struct Node *h) {
    if (h == NULL) { printf("empty\n"); return; }
    do {
        printf("%d ", h->data);
        h = h->next;
    } while (h != Head);
    printf("\n");
}

void RDisplay(struct Node *h) {
    static int flag = 0;
    if (h != Head || flag == 0) {
        flag = 1;
        printf("%d ", h->data);
        RDisplay(h->next);
    }
    flag = 0;
}

int Length(struct Node *p) {
    int len = 0;
    if (p == NULL) return 0;
    do { len++; p = p->next; } while (p != Head);
    return len;
}

void Insert(int pos, int x) {
    struct Node *t, *p = Head;
    if (pos < 0 || pos > Length(Head)) return;
    t = malloc(sizeof(struct Node));
    t->data = x;
    if (pos == 0) {
        if (Head == NULL) { Head = t; Head->next = Head; }
        else {
            while (p->next != Head) p = p->next;   // last node
            p->next = t;
            t->next = Head;
            Head = t;
        }
    } else {
        for (int i = 0; i < pos - 1; i++) p = p->next;
        t->next = p->next;
        p->next = t;
    }
}

int Delete(int pos) {
    struct Node *p = Head, *q;
    int x;
    if (pos < 1 || pos > Length(Head)) return -1;
    if (pos == 1) {
        while (p->next != Head) p = p->next;      // last node
        x = Head->data;
        if (p == Head) { free(Head); Head = NULL; }
        else { p->next = Head->next; free(Head); Head = p->next; }
    } else {
        for (int i = 0; i < pos - 2; i++) p = p->next;
        q = p->next;
        p->next = q->next;
        x = q->data;
        free(q);
    }
    return x;
}

int main(void) {
    int A[] = {2, 3, 4, 5, 6};
    create(A, 5);
    Display(Head);
    RDisplay(Head); printf("\n");
    Insert(0, 1);   Display(Head);
    Insert(6, 7);   Display(Head);
    printf("deleted %d: ", Delete(1)); Display(Head);
    printf("deleted %d: ", Delete(3)); Display(Head);
    return 0;
}
