#include <stdio.h>
#include <stdlib.h>
#define SIZE 10

struct Node {
    int data;
    struct Node *next;
};

int hash(int key) { return key % SIZE; }

// insert into a chain keeping it sorted (from the linked list section)
void SortedInsert(struct Node **H, int x) {
    struct Node *t = malloc(sizeof(struct Node));
    t->data = x;
    t->next = NULL;
    if (*H == NULL || x < (*H)->data) {      // empty chain or new first node
        t->next = *H;
        *H = t;
        return;
    }
    struct Node *p = *H, *q = NULL;
    while (p && p->data < x) { q = p; p = p->next; }
    t->next = q->next;
    q->next = t;
}

void Insert(struct Node *HT[], int key) {
    SortedInsert(&HT[hash(key)], key);
}

struct Node *Search(struct Node *HT[], int key) {
    struct Node *p = HT[hash(key)];
    while (p && p->data <= key) {            // sorted: stop once data > key
        if (p->data == key) return p;
        p = p->next;
    }
    return NULL;
}

int main(void) {
    struct Node *HT[SIZE] = {NULL};          // array of 10 NULL pointers
    int keys[] = {16, 12, 25, 39, 6, 122, 5, 68, 75};
    for (int i = 0; i < 9; i++) Insert(HT, keys[i]);

    for (int i = 0; i < SIZE; i++) {
        printf("%d:", i);
        for (struct Node *p = HT[i]; p; p = p->next) printf(" %d", p->data);
        printf("\n");
    }
    printf("search 25: %s\n", Search(HT, 25) ? "found" : "not found");
    printf("search 45: %s\n", Search(HT, 45) ? "found" : "not found");

    for (int i = 0; i < SIZE; i++)           // free every chain
        while (HT[i]) { struct Node *t = HT[i]; HT[i] = t->next; free(t); }
    return 0;
}
