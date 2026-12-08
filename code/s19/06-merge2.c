#include <stdio.h>

/* Merge two sorted arrays A (m elements) and B (n elements) into C */
void Merge(int A[], int B[], int C[], int m, int n) {
    int i = 0, j = 0, k = 0;
    while (i < m && j < n) {
        if (A[i] < B[j]) C[k++] = A[i++];
        else             C[k++] = B[j++];
    }
    for (; i < m; i++) C[k++] = A[i];   /* copy leftovers of A */
    for (; j < n; j++) C[k++] = B[j];   /* copy leftovers of B */
}

/* Merge two sorted halves A[l..mid] and A[mid+1..h] of ONE array */
void MergeSingle(int A[], int l, int mid, int h) {
    int i = l, j = mid + 1, k = l;
    int B[100];                          /* auxiliary array */
    while (i <= mid && j <= h) {
        if (A[i] < A[j]) B[k++] = A[i++];
        else             B[k++] = A[j++];
    }
    for (; i <= mid; i++) B[k++] = A[i];
    for (; j <= h; j++)   B[k++] = A[j];
    for (i = l; i <= h; i++) A[i] = B[i]; /* copy back */
}

int main(void) {
    int A[] = {3, 8, 16, 20, 25};
    int B[] = {4, 10, 12, 22, 23};
    int C[10];
    Merge(A, B, C, 5, 5);
    printf("two lists : ");
    for (int i = 0; i < 10; i++) printf("%d ", C[i]);
    printf("\n");

    int D[] = {2, 5, 8, 12, 3, 6, 7, 10};
    MergeSingle(D, 0, 3, 7);
    printf("one array : ");
    for (int i = 0; i < 8; i++) printf("%d ", D[i]);
    printf("\n");
    return 0;
}
