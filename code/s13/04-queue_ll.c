#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *front = NULL, *rear = NULL;

void enqueue(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    if (t == NULL) {
        printf("Queue is full\n");
        return;
    }
    t->data = x;
    t->next = NULL;
    if (front == NULL)          // first node: both point to it
        front = rear = t;
    else {
        rear->next = t;
        rear = t;
    }
}

int dequeue(void) {
    int x = -1;
    if (front == NULL)
        printf("Queue is empty\n");
    else {
        struct Node *p = front;
        front = front->next;
        if (front == NULL) rear = NULL;   // queue became empty (not in the video; avoids a dangling rear)
        x = p->data;
        free(p);
    }
    return x;
}

void display(void) {
    for (struct Node *p = front; p; p = p->next)
        printf("%d ", p->data);
    printf("\n");
}

int main(void) {
    enqueue(6); enqueue(3); enqueue(8); enqueue(9);
    display();
    int a = dequeue();
    int b = dequeue();
    printf("dequeued %d %d\n", a, b);
    display();
    dequeue(); dequeue();
    dequeue();
    return 0;
}
