#include <stdio.h>

void Merge(int A[], int l, int mid, int h) {
    int i = l, j = mid + 1, k = l;
    int B[100];
    while (i <= mid && j <= h) {
        if (A[i] <= A[j]) B[k++] = A[i++];
        else              B[k++] = A[j++];
    }
    for (; i <= mid; i++) B[k++] = A[i];
    for (; j <= h; j++)   B[k++] = A[j];
    for (i = l; i <= h; i++) A[i] = B[i];
}

int min(int a, int b) { return a < b ? a : b; }

/* Safe for every n: merge runs of size 'w' into runs of size 2w */
void IMergeSort(int A[], int n) {
    for (int w = 1; w < n; w *= 2)
        for (int l = 0; l + w < n; l += 2 * w) {
            int mid = l + w - 1;
            int h = min(l + 2 * w - 1, n - 1);  /* last run may be short */
            Merge(A, l, mid, h);
        }
}

int main(void) {
    int A[] = {11, 3, 7, 4, 9, 2, 6, 5, 1, 10, 8};   /* n = 11 */
    IMergeSort(A, 11);
    for (int i = 0; i < 11; i++) printf("%d ", A[i]);
    printf("\n");
    return 0;
}
