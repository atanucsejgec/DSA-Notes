#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

struct Node *push(struct Node *first, int x) {
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x; t->next = first;
    return t;
}

struct Node *removeAll(struct Node *first, int x) {
    struct Node dummy = {0, first}, *q = &dummy;
    while (q->next) {
        if (q->next->data == x) {
            struct Node *p = q->next;
            q->next = p->next;
            free(p);
        } else {
            q = q->next;
        }
    }
    return dummy.next;
}

int main(void) {
    struct Node *first = NULL;
    int A[] = {4, 7, 4, 1, 4, 4};
    for (int i = 5; i >= 0; i--) first = push(first, A[i]);   // 4 4 1 4 7 4
    first = removeAll(first, 4);
    for (struct Node *p = first; p; p = p->next) printf("%d ", p->data);
    printf("\n");
    return 0;
}
