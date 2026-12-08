#include <stdio.h>

#define N 5
int A[3 * N - 2];

int Index(int i, int j) {
    if (i - j == 1)  return i - 2;            /* lower diagonal */
    if (i - j == 0)  return N + i - 2;        /* main diagonal  */
    if (i - j == -1) return 2 * N + i - 2;    /* upper diagonal */
    return -1;                                /* not stored     */
}

void Set(int i, int j, int x) { int k = Index(i, j); if (k >= 0) A[k] = x; }
int  Get(int i, int j)        { int k = Index(i, j); return k >= 0 ? A[k] : 0; }

int main(void) {
    for (int i = 1; i <= N; i++)
        for (int j = 1; j <= N; j++)
            Set(i, j, 10 * i + j);            /* off-band values are ignored */
    for (int i = 1; i <= N; i++) {
        for (int j = 1; j <= N; j++)
            printf("%3d", Get(i, j));
        printf("\n");
    }
    printf("A: ");
    for (int k = 0; k < 3 * N - 2; k++) printf("%d ", A[k]);
    printf("\n");
    return 0;
}
