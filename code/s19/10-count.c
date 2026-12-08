#include <stdio.h>
#include <stdlib.h>

int findMax(int A[], int n) {
    int max = A[0];
    for (int i = 1; i < n; i++)
        if (A[i] > max) max = A[i];
    return max;
}

void CountSort(int A[], int n) {
    int max = findMax(A, n);
    int *C = calloc(max + 1, sizeof(int));   /* count array, all 0 */

    for (int i = 0; i < n; i++)
        C[A[i]]++;                            /* count each value */

    printf("count: ");
    for (int v = 0; v <= max; v++)
        if (C[v]) printf("%d:%d ", v, C[v]);
    printf("\n");

    int i = 0, j = 0;
    while (j < max + 1) {                     /* write values back */
        if (C[j] > 0) { A[i++] = j; C[j]--; }
        else j++;
    }
    free(C);
}

int main(void) {
    int A[] = {6, 3, 9, 10, 15, 6, 8, 12, 3, 6};
    int n = sizeof(A) / sizeof(A[0]);
    CountSort(A, n);
    printf("sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
