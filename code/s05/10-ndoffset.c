#include <stdio.h>

// row-major offset (in elements) of index[] in an array with dims d[]
long rowOffset(int n, const int d[], const int index[]) {
    long off = 0;
    for (int p = 0; p < n; p++)
        off = off * d[p] + index[p];     // Horner: n-1 useful multiplications
    return off;
}

long colOffset(int n, const int d[], const int index[]) {
    long off = 0;
    for (int p = n - 1; p >= 0; p--)
        off = off * d[p] + index[p];     // same idea, from the right
    return off;
}

int main(void) {
    int d[4] = {2, 3, 4, 5};
    int idx[4] = {1, 2, 3, 4};           // the last element
    printf("row-major offset = %ld\n", rowOffset(4, d, idx));
    printf("col-major offset = %ld\n", colOffset(4, d, idx));

    static int A[2][3][4][5];            // check against the compiler
    printf("compiler offset  = %ld\n", (long)(&A[1][2][3][4] - &A[0][0][0][0]));
    return 0;
}
