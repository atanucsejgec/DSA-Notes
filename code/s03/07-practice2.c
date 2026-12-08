#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *A[2];                                  /* 2 pointers on the stack */
    for (int i = 0; i < 2; i++)
        A[i] = (int *)malloc(3 * sizeof(int));  /* each row in the heap */
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            A[i][j] = i * 3 + j;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", A[i][j]);
        printf("\n");
    }
    for (int i = 0; i < 2; i++) free(A[i]);
    return 0;
}
