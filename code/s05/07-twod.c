#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // 1. normal 2D array (stack)
    int A[3][4] = {{1, 2, 3, 4}, {2, 4, 6, 8}, {1, 3, 5, 7}};

    // 2. array of pointers (pointers in stack, rows in heap)
    int *B[3];
    for (int i = 0; i < 3; i++) B[i] = (int *)malloc(4 * sizeof(int));

    // 3. double pointer (everything in heap)
    int **C = (int **)malloc(3 * sizeof(int *));
    for (int i = 0; i < 3; i++) C[i] = (int *)malloc(4 * sizeof(int));

    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 4; j++) {
            B[i][j] = A[i][j] * 10;
            C[i][j] = A[i][j] * 100;
        }

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) printf("%d ", A[i][j]);
        printf("| ");
        for (int j = 0; j < 4; j++) printf("%d ", B[i][j]);
        printf("| ");
        for (int j = 0; j < 4; j++) printf("%d ", C[i][j]);
        printf("\n");
    }

    for (int i = 0; i < 3; i++) { free(B[i]); free(C[i]); }
    free(C);
    return 0;
}
