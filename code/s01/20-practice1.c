#include <stdio.h>

void stats(int A[], int n, int *sum, int *max) {
    *sum = 0;
    *max = A[0];
    for (int i = 0; i < n; i++) {
        *sum += A[i];
        if (A[i] > *max) *max = A[i];
    }
}

int main(void) {
    int A[] = {7, 3, 12, 5, 9};
    int s, m;
    stats(A, 5, &s, &m);
    printf("sum %d max %d\n", s, m);
    return 0;
}
