#include <stdio.h>

int main(void) {
    int A[] = {5, 8, 3, 9, 6, 2, 10, 7, -1, 4};
    int n = 10, min = A[0], max = A[0], cmp = 0;
    for (int i = 1; i < n; i++) {
        cmp++;
        if (A[i] < min) min = A[i];
        else { cmp++; if (A[i] > max) max = A[i]; }
    }
    printf("min=%d max=%d comparisons=%d\n", min, max, cmp);
    return 0;
}
