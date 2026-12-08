#include <stdio.h>

int removeDup(int A[], int n) {
    if (n == 0) return 0;
    int k = 1;                       // A[0..k-1] is the answer so far
    for (int i = 1; i < n; i++)
        if (A[i] != A[k - 1]) A[k++] = A[i];
    return k;
}

int main(void) {
    int A[] = {2, 2, 3, 5, 5, 5, 8, 9, 9};
    int k = removeDup(A, 9);
    for (int i = 0; i < k; i++) printf("%d ", A[i]);
    printf("(length %d)\n", k);
    return 0;
}
