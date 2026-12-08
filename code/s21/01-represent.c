#include <stdio.h>
#include <stdlib.h>
#define N 7
#define E 9

struct Node { int v; struct Node *next; };

int main(void) {
    int edges[E][2] = {{1,2},{1,3},{1,4},{2,3},{3,4},{3,5},{4,5},{5,6},{5,7}};

    // a) adjacency matrix
    int A[N + 1][N + 1] = {{0}};
    for (int i = 0; i < E; i++) {
        A[edges[i][0]][edges[i][1]] = 1;
        A[edges[i][1]][edges[i][0]] = 1;      // undirected: both ways
    }
    printf("matrix:\n");
    for (int u = 1; u <= N; u++) {
        for (int v = 1; v <= N; v++) printf("%d ", A[u][v]);
        printf("\n");
    }

    // b) adjacency list (built from the matrix so neighbours are in order)
    struct Node *adj[N + 1] = {NULL};
    for (int u = 1; u <= N; u++)
        for (int v = N; v >= 1; v--)          // insert at head, so go backwards
            if (A[u][v]) {
                struct Node *t = malloc(sizeof *t);
                t->v = v; t->next = adj[u]; adj[u] = t;
            }

    // c) compact list: C[1..N] = start, C[N+1] = end, neighbours after
    int C[N + 2 + 2 * E], k = N + 2;
    for (int u = 1; u <= N; u++) {
        C[u] = k;
        for (struct Node *p = adj[u]; p; p = p->next) C[k++] = p->v;
    }
    C[N + 1] = k;
    printf("compact:");
    for (int i = 1; i < k; i++) printf(" %d", C[i]);
    printf("\nneighbours of 5:");
    for (int i = C[5]; i < C[6]; i++) printf(" %d", C[i]);
    printf("\n");

    for (int u = 1; u <= N; u++)
        while (adj[u]) { struct Node *t = adj[u]; adj[u] = t->next; free(t); }
    return 0;
}
