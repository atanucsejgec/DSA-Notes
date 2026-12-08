#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

int main(void) {
    struct Node *p = (struct Node *)malloc(sizeof(struct Node));  // C
    // C++: Node *p = new Node;
    p->data = 10;
    p->next = NULL;
    printf("data = %d, next is %s\n", p->data, p->next == NULL ? "NULL" : "set");
    printf("size of node = %zu bytes\n", sizeof(struct Node));
    free(p);
    return 0;
}
