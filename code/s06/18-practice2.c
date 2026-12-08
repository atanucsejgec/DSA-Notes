#include <stdio.h>

void rev(int A[], int i, int j) {
    for (; i < j; i++, j--) { int t = A[i]; A[i] = A[j]; A[j] = t; }
}

int main(void) {
    int A[] = {1, 2, 3, 4, 5, 6, 7}, n = 7, k = 3;
    k %= n;
    rev(A, 0, n - 1);      // 7 6 5 4 3 2 1
    rev(A, 0, k - 1);      // 5 6 7 | 4 3 2 1
    rev(A, k, n - 1);      // 5 6 7 1 2 3 4
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
