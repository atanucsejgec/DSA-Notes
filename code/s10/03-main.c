#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *first = NULL;            // global pointer to the first node

void create(int A[], int n) {
    struct Node *t, *last;
    first = (struct Node *)malloc(sizeof(struct Node));
    first->data = A[0];
    first->next = NULL;
    last = first;
    for (int i = 1; i < n; i++) {
        t = (struct Node *)malloc(sizeof(struct Node));
        t->data = A[i];
        t->next = NULL;
        last->next = t;     // join
        last = t;           // move last
    }
}

void Display(struct Node *p) {
    while (p != NULL) {
        printf("%d ", p->data);
        p = p->next;
    }
    printf("\n");
}

void RDisplay(struct Node *p) {        // print, then call
    if (p != NULL) {
        printf("%d ", p->data);
        RDisplay(p->next);
    }
}

void RRevDisplay(struct Node *p) {     // call, then print
    if (p != NULL) {
        RRevDisplay(p->next);
        printf("%d ", p->data);
    }
}

int main(void) {
    int A[] = {3, 5, 7, 10, 15};
    create(A, 5);
    Display(first);
    RDisplay(first);    printf("\n");
    RRevDisplay(first); printf("\n");
    return 0;
}
