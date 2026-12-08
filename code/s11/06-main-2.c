#include <stdio.h>
#include <stdlib.h>
#include <math.h>

struct Node { int coeff, exp; struct Node *next; };

void append(struct Node **head, struct Node **last, int c, int e) {
    struct Node *t = malloc(sizeof(struct Node));
    t->coeff = c; t->exp = e; t->next = NULL;
    if (*head == NULL) *head = *last = t;
    else { (*last)->next = t; *last = t; }
}

struct Node *create(int terms[][2], int n) {      // terms[i] = {coeff, exp}
    struct Node *head = NULL, *last = NULL;
    for (int i = 0; i < n; i++) append(&head, &last, terms[i][0], terms[i][1]);
    return head;
}

void Display(struct Node *p) {
    while (p) {
        printf("%dx^%d", p->coeff, p->exp);
        p = p->next;
        if (p) printf(" + ");
    }
    printf("\n");
}

long Eval(struct Node *p, int x) {
    long val = 0;
    while (p) {
        val += p->coeff * (long)pow(x, p->exp);
        p = p->next;
    }
    return val;
}

struct Node *Add(struct Node *p, struct Node *q) {
    struct Node *head = NULL, *last = NULL;
    while (p && q) {
        if (p->exp > q->exp)      { append(&head, &last, p->coeff, p->exp); p = p->next; }
        else if (p->exp < q->exp) { append(&head, &last, q->coeff, q->exp); q = q->next; }
        else {
            int c = p->coeff + q->coeff;
            if (c != 0) append(&head, &last, c, p->exp);
            p = p->next; q = q->next;
        }
    }
    for (; p; p = p->next) append(&head, &last, p->coeff, p->exp);
    for (; q; q = q->next) append(&head, &last, q->coeff, q->exp);
    return head;
}

int main(void) {
    int a[][2] = {{3, 5}, {2, 4}, {5, 2}, {7, 0}};
    int b[][2] = {{3, 4}, {-5, 2}, {1, 1}};
    struct Node *P = create(a, 4), *Q = create(b, 3);
    printf("P     = "); Display(P);
    printf("Q     = "); Display(Q);
    printf("P + Q = "); Display(Add(P, Q));
    printf("P(1) = %ld, P(2) = %ld\n", Eval(P, 1), Eval(P, 2));
    return 0;
}
