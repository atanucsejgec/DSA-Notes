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

int visited[N + 1];

void DFS(int u) {                         // recursive (course version)
    if (visited[u]) return;
    printf("%d ", u);
    visited[u] = 1;
    for (int v = 1; v <= N; v++)
        if (A[u][v] == 1 && !visited[v])
            DFS(v);
}

void DFSStack(int start) {                // explicit stack, same order
    int seen[N + 1] = {0}, S[N * N + 1], top = -1;
    S[++top] = start;
    while (top >= 0) {
        int u = S[top--];
        if (seen[u]) continue;
        printf("%d ", u);
        seen[u] = 1;
        for (int v = N; v >= 1; v--)      // push big first so small pops first
            if (A[u][v] == 1 && !seen[v])
                S[++top] = v;
    }
    printf("\n");
}

int main(void) {
    printf("DFS from 1: "); DFS(1); printf("\n");
    for (int i = 0; i <= N; i++) visited[i] = 0;
    printf("DFS from 4: "); DFS(4); printf("\n");
    printf("Stack DFS from 4: "); DFSStack(4);
    return 0;
}
