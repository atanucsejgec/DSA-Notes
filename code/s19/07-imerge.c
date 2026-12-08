#include <stdio.h>

void Merge(int A[], int l, int mid, int h) {
    int i = l, j = mid + 1, k = l;
    int B[100];
    while (i <= mid && j <= h) {
        if (A[i] < A[j]) B[k++] = A[i++];
        else             B[k++] = A[j++];
    }
    for (; i <= mid; i++) B[k++] = A[i];
    for (; j <= h; j++)   B[k++] = A[j];
    for (i = l; i <= h; i++) A[i] = B[i];
}

void print(int A[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
}

/* Bottom-up (iterative) merge sort: 2-way merging, pass by pass */
void IMergeSort(int A[], int n) {
    int p;
    for (p = 2; p <= n; p = p * 2) {            /* p = size of merged list */
        for (int i = 0; i + p - 1 < n; i = i + p) {
            int l = i, h = i + p - 1;
            int mid = (l + h) / 2;
            Merge(A, l, mid, h);
        }
        printf("after p=%d: ", p);
        print(A, n);
    }
    if (p / 2 < n) {                             /* odd leftover list */
        Merge(A, 0, p / 2 - 1, n - 1);
        printf("final merge: ");
        print(A, n);
    }
}

int main(void) {
    int A[] = {8, 3, 7, 4, 9, 2, 6, 5};
    IMergeSort(A, 8);

    int B[] = {8, 3, 7, 4, 9, 2, 6, 5, 1};     /* n not a power of 2 */
    printf("\nn = 9:\n");
    IMergeSort(B, 9);
    return 0;
}
