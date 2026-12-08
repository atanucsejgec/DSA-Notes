#include <stdio.h>

int G[7][7] = {{0,0,0,0,0,0,0},
               {0,0,1,1,0,0,0},
               {0,1,0,0,1,0,0},
               {0,1,0,0,1,0,0},
               {0,0,1,1,0,1,1},
               {0,0,0,0,1,0,0},
               {0,0,0,0,1,0,0}};

void BFS(int G[][7], int start, int n) {
    int Q[7], front = 0, rear = 0, visited[7] = {0};
    printf("%d ", start);
    visited[start] = 1;
    Q[rear++] = start;
    while (front != rear) {
        int i = Q[front++];
        for (int j = 1; j < n; j++)
            if (G[i][j] == 1 && visited[j] == 0) {
                printf("%d ", j);
                visited[j] = 1;
                Q[rear++] = j;
            }
    }
    printf("\n");
}

void DFS(int G[][7], int start, int n) {
    static int visited[7] = {0};          // shared by all calls
    if (visited[start] == 0) {
        printf("%d ", start);
        visited[start] = 1;               // forget this line = infinite recursion
        for (int j = 1; j < n; j++)
            if (G[start][j] == 1 && visited[j] == 0)
                DFS(G, j, n);
    }
}

int main(void) {
    int starts[] = {1, 4, 5, 3};
    for (int s = 0; s < 4; s++) { printf("BFS from %d: ", starts[s]); BFS(G, starts[s], 7); }
    printf("DFS from 1: "); DFS(G, 1, 7); printf("\n");
    return 0;
}
