#include <stdio.h>
#include <stdlib.h>

struct Node {
    struct Node *lchild;
    int data;
    struct Node *rchild;
};

// ---- queue of Node* (Bari keeps this in Queue.h) ----
struct Queue {
    int size, front, rear;
    struct Node **Q;            // array of node pointers
};
void createQueue(struct Queue *q, int size) {
    q->size = size;
    q->front = q->rear = 0;     // circular queue
    q->Q = (struct Node **)malloc(size * sizeof(struct Node *));
}
void enqueue(struct Queue *q, struct Node *x) {
    if ((q->rear + 1) % q->size == q->front) { printf("Queue is full\n"); return; }
    q->rear = (q->rear + 1) % q->size;
    q->Q[q->rear] = x;
}
struct Node *dequeue(struct Queue *q) {
    if (q->front == q->rear) return NULL;
    q->front = (q->front + 1) % q->size;
    return q->Q[q->front];
}
int isEmpty(struct Queue *q) { return q->front == q->rear; }

// ---- the tree ----
struct Node *root = NULL;

void create(void) {
    struct Node *p, *t;
    int x;
    struct Queue q;
    createQueue(&q, 100);

    printf("Enter root value: ");
    scanf("%d", &x);
    root = (struct Node *)malloc(sizeof(struct Node));
    root->data = x;
    root->lchild = root->rchild = NULL;
    enqueue(&q, root);

    while (!isEmpty(&q)) {
        p = dequeue(&q);
        printf("Enter left child of %d: ", p->data);
        scanf("%d", &x);
        if (x != -1) {
            t = (struct Node *)malloc(sizeof(struct Node));
            t->data = x;
            t->lchild = t->rchild = NULL;
            p->lchild = t;
            enqueue(&q, t);
        }
        printf("Enter right child of %d: ", p->data);
        scanf("%d", &x);
        if (x != -1) {
            t = (struct Node *)malloc(sizeof(struct Node));
            t->data = x;
            t->lchild = t->rchild = NULL;
            p->rchild = t;
            enqueue(&q, t);
        }
    }
    free(q.Q);
}

void preorder(struct Node *p) {
    if (p) {
        printf("%d ", p->data);
        preorder(p->lchild);
        preorder(p->rchild);
    }
}
void inorder(struct Node *p) {
    if (p) {
        inorder(p->lchild);
        printf("%d ", p->data);
        inorder(p->rchild);
    }
}
void postorder(struct Node *p) {
    if (p) {
        postorder(p->lchild);
        postorder(p->rchild);
        printf("%d ", p->data);
    }
}

int main(void) {
    create();
    printf("\nPre  : "); preorder(root);
    printf("\nIn   : "); inorder(root);
    printf("\nPost : "); postorder(root);
    printf("\n");
    return 0;
}
