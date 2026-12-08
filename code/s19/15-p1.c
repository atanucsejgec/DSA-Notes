#include <stdio.h>
#include <limits.h>

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

int partition(int A[], int l, int h) {        /* same as the course */
    int pivot = A[l], i = l, j = h;
    do {
        do { i++; } while (A[i] <= pivot);
        do { j--; } while (A[j] > pivot);
        if (i < j) swap(&A[i], &A[j]);
    } while (i < j);
    swap(&A[l], &A[j]);
    return j;
}

/* k-th smallest (k from 0): recurse into ONE side only */
int QuickSelect(int A[], int l, int h, int k) {
    int j = partition(A, l, h);
    if (j == k) return A[j];
    if (k < j)  return QuickSelect(A, l, j, k);
    return QuickSelect(A, j + 1, h, k);
}

int main(void) {
    int A[] = {10, 16, 8, 12, 15, 6, 3, 9, 5, INT_MAX};
    printf("3rd smallest = %d\n", QuickSelect(A, 0, 9, 2));
    return 0;
}
