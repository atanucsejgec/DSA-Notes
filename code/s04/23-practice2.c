#include <stdio.h>

int sumArr(int A[], int n) {                 // O(n)
    if (n == 0) return 0;
    return sumArr(A, n - 1) + A[n - 1];
}

int bsearch_rec(int A[], int l, int h, int key) {   // O(log n)
    if (l > h) return -1;
    int mid = (l + h) / 2;
    if (A[mid] == key) return mid;
    if (key < A[mid]) return bsearch_rec(A, l, mid - 1, key);
    return bsearch_rec(A, mid + 1, h, key);
}

int main(void) {
    int A[] = {3, 6, 8, 12, 15, 20, 27};
    printf("sum = %d\n", sumArr(A, 7));
    printf("index of 15 = %d\n", bsearch_rec(A, 0, 6, 15));
    printf("index of 5 = %d\n", bsearch_rec(A, 0, 6, 5));
    return 0;
}
