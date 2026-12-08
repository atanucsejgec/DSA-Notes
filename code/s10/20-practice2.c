#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

struct Node *build(int A[], int n) {
    struct Node *first = NULL;
    for (int i = n - 1; i >= 0; i--) {
        struct Node *t = malloc(sizeof(struct Node));
        t->data = A[i]; t->next = first; first = t;
    }
    return first;
}

struct Node *reverse(struct Node *p) {
    struct Node *q = NULL, *r = NULL;
    while (p) { r = q; q = p; p = p->next; q->next = r; }
    return q;
}

int isPalindrome(struct Node *first) {
    struct Node *slow = first, *fast = first;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    struct Node *b = reverse(slow), *a = first;
    while (b) {
        if (a->data != b->data) return 0;
        a = a->next; b = b->next;
    }
    return 1;
}

int main(void) {
    int A[] = {1, 2, 3, 2, 1}, B[] = {1, 2, 2, 3};
    printf("%d %d\n", isPalindrome(build(A, 5)), isPalindrome(build(B, 4)));
    return 0;
}
