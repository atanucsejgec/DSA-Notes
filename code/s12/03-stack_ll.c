#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *top = NULL;

void push(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    if (t == NULL)
        printf("Stack is full\n");
    else {
        t->data = x;
        t->next = top;
        top = t;
    }
}

int pop(void) {
    int x = -1;
    if (top == NULL)
        printf("Stack is empty\n");
    else {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}

int peek(int pos) {
    struct Node *p = top;
    for (int i = 0; p != NULL && i < pos - 1; i++)
        p = p->next;
    return p != NULL ? p->data : -1;
}

void display(void) {
    for (struct Node *p = top; p != NULL; p = p->next)
        printf("%d ", p->data);
    printf("\n");
}

int main(void) {
    push(10); push(20); push(30);
    display();
    printf("peek(3) = %d\n", peek(3));
    printf("popped %d\n", pop());
    display();
    pop(); pop();
    pop();                       // one too many
    return 0;
}
