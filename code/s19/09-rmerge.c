#include <stdio.h>

void Merge(int A[], int l, int mid, int h) {
    int i = l, j = mid + 1, k = l;
    int B[100];
    while (i <= mid && j <= h) {
        if (A[i] <= A[j]) B[k++] = A[i++];   /* <= keeps it stable */
        else              B[k++] = A[j++];
    }
    for (; i <= mid; i++) B[k++] = A[i];
    for (; j <= h; j++)   B[k++] = A[j];
    for (i = l; i <= h; i++) A[i] = B[i];
}

void MergeSort(int A[], int l, int h, int depth) {
    if (l < h) {
        int mid = (l + h) / 2;
        MergeSort(A, l, mid, depth + 1);      /* sort left half  */
        MergeSort(A, mid + 1, h, depth + 1);  /* sort right half */
        Merge(A, l, mid, h);                  /* merge them      */
        printf("%*smerge [%d..%d]: ", depth * 2, "", l, h);
        for (int i = l; i <= h; i++) printf("%d ", A[i]);
        printf("\n");
    }
}

int main(void) {
    int A[] = {9, 3, 7, 5, 6, 4, 8, 2};
    MergeSort(A, 0, 7, 0);
    printf("sorted: ");
    for (int i = 0; i < 8; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
