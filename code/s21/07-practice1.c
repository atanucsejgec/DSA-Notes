#include <stdio.h>
#define N 8

int A[N + 1][N + 1], visited[N + 1];

void DFS(int u) {
    visited[u] = 1;
    printf(" %d", u);
    for (int v = 1; v <= N; v++)
        if (A[u][v] && !visited[v]) DFS(v);
}

int main(void) {
    int e[][2] = {{1,2},{2,3},{4,5},{6,7}};
    for (int i = 0; i < 4; i++) A[e[i][0]][e[i][1]] = A[e[i][1]][e[i][0]] = 1;
    int count = 0;
    for (int u = 1; u <= N; u++)
        if (!visited[u]) {
            printf("component %d:", ++count);
            DFS(u);
            printf("\n");
        }
    printf("components = %d\n", count);
    return 0;
}
