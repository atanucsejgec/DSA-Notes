#include <stdio.h>
#include <stdlib.h>
#define SIZE 10

struct Node { int data; struct Node *next; };

void Insert(struct Node *HT[], int x) {      // sorted insert into chain
    struct Node **pp = &HT[x % SIZE];
    while (*pp && (*pp)->data < x) pp = &(*pp)->next;
    struct Node *t = malloc(sizeof *t);
    t->data = x; t->next = *pp; *pp = t;
}

int Delete(struct Node *HT[], int x) {
    struct Node **pp = &HT[x % SIZE];
    while (*pp && (*pp)->data != x) pp = &(*pp)->next;
    if (!*pp) return 0;                       // not found
    struct Node *t = *pp;
    *pp = t->next;                            // unlink
    free(t);
    return 1;
}

void Show(struct Node *HT[], int i) {
    printf("%d:", i);
    for (struct Node *p = HT[i]; p; p = p->next) printf(" %d", p->data);
    printf("\n");
}

int main(void) {
    struct Node *HT[SIZE] = {NULL};
    int keys[] = {16, 12, 25, 39, 6, 122, 5, 68, 75};
    for (int i = 0; i < 9; i++) Insert(HT, keys[i]);
    Delete(HT, 25);
    Delete(HT, 122);
    Show(HT, 2);
    Show(HT, 5);
    for (int i = 0; i < SIZE; i++)
        while (HT[i]) { struct Node *t = HT[i]; HT[i] = t->next; free(t); }
    return 0;
}
