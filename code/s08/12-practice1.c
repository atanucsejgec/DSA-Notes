#include <stdio.h>

#define N 4
#define SIZE (N * (N + 1) / 2)

int main(void) {
    int A[SIZE] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    int B[SIZE] = {10, 9, 8, 7, 6, 5, 4, 3, 2, 1};
    int C[SIZE];
    for (int k = 0; k < SIZE; k++)
        C[k] = A[k] + B[k];
    for (int i = 1; i <= N; i++) {
        for (int j = 1; j <= N; j++)
            printf("%3d", i >= j ? C[i * (i - 1) / 2 + j - 1] : 0);
        printf("\n");
    }
    return 0;
}
