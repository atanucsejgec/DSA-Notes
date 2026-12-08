#include <stdio.h>
#include <stdbool.h>

/* 0-based array: is it a max heap? Check every parent with its children. */
bool isMaxHeap(int A[], int n) {
    for (int i = 0; i <= n / 2 - 1; i++) {        /* only non-leaf nodes */
        int l = 2 * i + 1, r = 2 * i + 2;
        if (A[i] < A[l]) return false;
        if (r < n && A[i] < A[r]) return false;
    }
    return true;
}

int main(void) {
    int a[] = {90, 15, 10, 7, 12, 2};
    int b[] = {9, 15, 10, 7, 12, 11};
    printf("%d %d\n", isMaxHeap(a, 6), isMaxHeap(b, 6));
    return 0;
}
