#include <stdio.h>
#define I 32767
#define N 7                                  // vertices
#define E 9                                  // edges

int edges[3][E] = {{ 1, 1,  2,  2, 3,  4,  4,  5,  5},
                   { 2, 6,  3,  7, 4,  5,  7,  6,  7},
                   {25, 5, 12, 10, 8, 16, 14, 20, 18}};
int set[N + 1] = {-1, -1, -1, -1, -1, -1, -1, -1};
int included[E] = {0};
int t[2][N - 1];

void Union(int u, int v) {                   // u, v are roots
    if (set[u] < set[v]) {                   // u's set is bigger (more negative)
        set[u] += set[v];
        set[v] = u;
    } else {
        set[v] += set[u];
        set[u] = v;
    }
}

int Find(int u) {                            // with collapsing
    int x = u;
    while (set[x] > 0) x = set[x];           // go up to the root
    while (u != x) {                         // point every node on the path to root
        int next = set[u];
        set[u] = x;
        u = next;
    }
    return x;
}

int main(void) {
    int i = 0, total = 0;
    while (i < N - 1) {
        int min = I, u = 0, v = 0, k = 0;
        for (int j = 0; j < E; j++)          // cheapest unused edge
            if (!included[j] && edges[2][j] < min) {
                min = edges[2][j]; u = edges[0][j]; v = edges[1][j]; k = j;
            }
        included[k] = 1;
        int ru = Find(u), rv = Find(v);
        if (ru != rv) {                      // different sets: no cycle
            t[0][i] = u; t[1][i] = v; i++;
            total += min;
            Union(ru, rv);
            printf("take (%d, %d) cost %d\n", u, v, min);
        } else {
            printf("skip (%d, %d) cost %d: cycle\n", u, v, min);
        }
    }
    printf("total = %d\n", total);
    return 0;
}
