#include <stdio.h>
#include <limits.h>

void swap(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}

/* Abdul Bari's partition: pivot = first element.
   A[h] must hold INT_MAX (infinity) so that i always stops. */
int partition(int A[], int l, int h) {
    int pivot = A[l];
    int i = l, j = h;
    do {
        do { i++; } while (A[i] <= pivot);   /* find element > pivot  */
        do { j--; } while (A[j] > pivot);    /* find element <= pivot */
        if (i < j) swap(&A[i], &A[j]);
    } while (i < j);
    swap(&A[l], &A[j]);                      /* pivot to its place    */
    return j;
}

void QuickSort(int A[], int l, int h) {
    if (l < h) {
        int j = partition(A, l, h);
        printf("pivot %2d placed at index %d\n", A[j], j);
        QuickSort(A, l, j);      /* j acts as the "infinity" of the left part */
        QuickSort(A, j + 1, h);
    }
}

int main(void) {
    int A[] = {10, 16, 8, 12, 15, 6, 3, 9, 5, INT_MAX};
    int n = 9;                   /* 9 real elements, A[9] = INT_MAX sentinel */
    QuickSort(A, 0, n);          /* h = n = index of the sentinel            */
    printf("sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
