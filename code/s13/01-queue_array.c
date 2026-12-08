#include <stdio.h>
#include <stdlib.h>

struct Queue {
    int size;
    int front;
    int rear;
    int *Q;
};

void create(struct Queue *q, int size) {
    q->size = size;
    q->front = q->rear = -1;
    q->Q = (int *)malloc(q->size * sizeof(int));
}

void enqueue(struct Queue *q, int x) {
    if (q->rear == q->size - 1)
        printf("Queue is full\n");
    else {
        q->rear++;
        q->Q[q->rear] = x;
    }
}

int dequeue(struct Queue *q) {
    int x = -1;
    if (q->front == q->rear)
        printf("Queue is empty\n");
    else {
        q->front++;
        x = q->Q[q->front];
    }
    return x;
}

void display(struct Queue q) {
    for (int i = q.front + 1; i <= q.rear; i++)
        printf("%d ", q.Q[i]);
    printf("\n");
}

int main(void) {
    struct Queue q;
    create(&q, 5);
    enqueue(&q, 10); enqueue(&q, 20); enqueue(&q, 30);
    display(q);
    printf("dequeued %d\n", dequeue(&q));
    display(q);
    enqueue(&q, 40); enqueue(&q, 50);
    enqueue(&q, 60);                  // rear is at the end already
    display(q);
    free(q.Q);
    return 0;
}
