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

struct Node *LSearch(struct Node *p, int key) {
    while (p) {
        if (p->data == key) return p;
        p = p->next;
    }
    return NULL;
}
struct Node *RSearch(struct Node *p, int key) {
    if (p == NULL) return NULL;
    if (p->data == key) return p;
    return RSearch(p->next, key);
}

struct Node *SearchMoveToHead(int key) {
    struct Node *p = first, *q = NULL;
    while (p) {
        if (p->data == key) {
            if (q != NULL) {          // not already first
                q->next = p->next;
                p->next = first;
                first = p;
            }
            return p;
        }
        q = p;
        p = p->next;
    }
    return NULL;
}

int main(void) {
    int A[] = {8, 3, 7, 12, 9};
    create(A, 5);
    printf("RSearch 12: %s\n", RSearch(first, 12) ? "found" : "not found");
    printf("LSearch 4 : %s\n", LSearch(first, 4) ? "found" : "not found");
    SearchMoveToHead(7);  Display(first);
    SearchMoveToHead(9);  Display(first);
    return 0;
}
