#include <stdio.h>
#define N 7

int A[N + 1][N + 1] = {
    {0,0,0,0,0,0,0,0},
    {0,0,1,1,1,0,0,0},
    {0,1,0,1,0,0,0,0},
    {0,1,1,0,1,1,0,0},
    {0,1,0,1,0,1,0,0},
    {0,0,0,1,1,0,1,1},
    {0,0,0,0,0,1,0,0},
    {0,0,0,0,0,1,0,0}};

// simple array queue (each vertex enters once, so N slots are enough)
int Q[N + 1], front = 0, rear = 0;
void enqueue(int x) { Q[rear++] = x; }
int dequeue(void) { return Q[front++]; }
int isEmpty(void) { return front == rear; }

void BFS(int start) {
    int visited[N + 1] = {0};
    front = rear = 0;
    printf("%d ", start);                  // visit
    visited[start] = 1;
    enqueue(start);
    while (!isEmpty()) {
        int u = dequeue();                 // explore u
        for (int v = 1; v <= N; v++)
            if (A[u][v] == 1 && !visited[v]) {
                printf("%d ", v);          // visit v
                visited[v] = 1;
                enqueue(v);
            }
    }
    printf("\n");
}

int main(void) {
    printf("BFS from 1: "); BFS(1);
    printf("BFS from 4: "); BFS(4);
    return 0;
}
