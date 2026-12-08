#include <stdio.h>

void swap(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}

void SelectionSort(int A[], int n) {
    int comps = 0, swaps = 0;
    for (int i = 0; i < n - 1; i++) {   /* i = position to fill          */
        int k = i;                       /* k = index of smallest so far  */
        for (int j = i + 1; j < n; j++) {
            comps++;
            if (A[j] < A[k]) k = j;
        }
        swap(&A[i], &A[k]);              /* exactly one swap per pass     */
        swaps++;
        printf("pass %d (min %d): ", i + 1, A[i]);
        for (int t = 0; t < n; t++) printf("%d ", A[t]);
        printf("\n");
    }
    printf("comparisons = %d, swaps = %d\n", comps, swaps);
}

int main(void) {
    int A[] = {8, 6, 3, 2, 5, 4};
    int n = sizeof(A) / sizeof(A[0]);
    SelectionSort(A, n);
    return 0;
}
