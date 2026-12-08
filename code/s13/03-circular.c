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
    q->front = q->rear = 0;
    q->Q = (int *)malloc(q->size * sizeof(int));
}

void enqueue(struct Queue *q, int x) {
    if ((q->rear + 1) % q->size == q->front)
        printf("Queue is full (cannot add %d)\n", x);
    else {
        q->rear = (q->rear + 1) % q->size;
        q->Q[q->rear] = x;
    }
}

int dequeue(struct Queue *q) {
    int x = -1;
    if (q->front == q->rear)
        printf("Queue is empty\n");
    else {
        q->front = (q->front + 1) % q->size;
        x = q->Q[q->front];
    }
    return x;
}

void display(struct Queue q) {
    int i = q.front;
    while (i != q.rear) {
        i = (i + 1) % q.size;
        printf("%d ", q.Q[i]);
    }
    printf("  (front=%d rear=%d)\n", q.front, q.rear);
}
/* Bari's video uses a do-while:  i = front+1;  do { print Q[i]; i = (i+1)%size; } while (i != (rear+1)%size);
   that prints one junk value when the queue is empty, so this page uses the while loop above. */

int main(void) {
    struct Queue q;
    create(&q, 5);                       // holds at most 4
    enqueue(&q, 10); enqueue(&q, 20); enqueue(&q, 30); enqueue(&q, 40);
    enqueue(&q, 50);
    display(q);
    int a = dequeue(&q);
    int b = dequeue(&q);
    printf("dequeued %d, %d\n", a, b);
    enqueue(&q, 50); enqueue(&q, 60);   // these wrap around to 0 and 1
    display(q);
    free(q.Q);
    return 0;
}
