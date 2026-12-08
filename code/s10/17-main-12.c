#include <stdio.h>
#include <stdlib.h>

struct Node { struct Node *prev; int data; struct Node *next; } *Head = NULL;

void InsertLast(int x) {                 // O(1) thanks to Head->prev
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    if (Head == NULL) { Head = t; t->next = t->prev = t; return; }
    struct Node *last = Head->prev;
    t->next = Head;
    t->prev = last;
    last->next = t;
    Head->prev = t;
}

void Display(void) {
    struct Node *p = Head;
    if (!p) return;
    do { printf("%d ", p->data); p = p->next; } while (p != Head);
    printf("| backwards: ");
    p = Head->prev;
    do { printf("%d ", p->data); p = p->prev; } while (p != Head->prev);
    printf("\n");
}

int main(void) {
    for (int x = 10; x <= 30; x += 10) InsertLast(x);
    Display();
    return 0;
}
