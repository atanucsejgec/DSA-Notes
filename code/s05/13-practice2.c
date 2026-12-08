#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int m = 3, n = 4;
    int A[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    int *L = (int *)malloc(m * n * sizeof(int));

    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            L[j * m + i] = A[i][j];           // column-major index

    for (int k = 0; k < m * n; k++) printf("%d ", L[k]);
    printf("\n");
    printf("A[1][2] = %d\n", L[2 * m + 1]);
    free(L);
    return 0;
}
