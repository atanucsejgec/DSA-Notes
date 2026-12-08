#include <stdio.h>
#define I 32767                            // infinity
#define N 7

int cost[N + 1][N + 1] = {
    {I, I, I, I, I, I, I, I},
    {I, I, 25, I, I, I, 5, I},
    {I, 25, I, 12, I, I, I, 10},
    {I, I, 12, I, 8, I, I, I},
    {I, I, I, 8, I, 16, I, 14},
    {I, I, I, I, 16, I, 20, 18},
    {I, 5, I, I, I, 20, I, I},
    {I, I, 10, I, 14, 18, I, I}};

int near[N + 1], t[2][N - 1];

int main(void) {
    int u = 0, v = 0, min = I, total;

    // 1. minimum cost edge in the upper triangle
    for (int i = 1; i <= N; i++) {
        near[i] = I;
        for (int j = i; j <= N; j++)
            if (cost[i][j] < min) { min = cost[i][j]; u = i; v = j; }
    }
    t[0][0] = u; t[1][0] = v;
    near[u] = near[v] = 0;                 // u and v are in the tree
    total = min;

    // 2. initialise near[]: closer of u, v
    for (int i = 1; i <= N; i++)
        if (near[i] != 0)
            near[i] = cost[i][u] < cost[i][v] ? u : v;

    // 3. repeat for the remaining n-2 edges
    for (int i = 1; i < N - 1; i++) {
        int k = 0;
        min = I;
        for (int j = 1; j <= N; j++)
            if (near[j] != 0 && cost[j][near[j]] < min) { k = j; min = cost[j][near[j]]; }
        t[0][i] = k; t[1][i] = near[k];
        total += min;
        near[k] = 0;
        for (int j = 1; j <= N; j++)       // update near[] using new vertex k
            if (near[j] != 0 && cost[j][k] < cost[j][near[j]])
                near[j] = k;
    }

    for (int i = 0; i < N - 1; i++)
        printf("(%d, %d) cost %d\n", t[0][i], t[1][i], cost[t[0][i]][t[1][i]]);
    printf("total = %d\n", total);
    return 0;
}
