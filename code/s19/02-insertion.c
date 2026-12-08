#include <stdio.h>

void print(const char *s, int A[], int n) {
    printf("%s", s);
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
}

void InsertionSort(int A[], int n) {
    int comps = 0, shifts = 0;
    for (int i = 1; i < n; i++) {     /* A[0..i-1] is already sorted */
        int x = A[i];                  /* element to insert           */
        int j = i - 1;
        while (j > -1 && (comps++, A[j] > x)) {
            A[j + 1] = A[j];           /* shift bigger element right  */
            shifts++;
            j--;
        }
        A[j + 1] = x;                  /* drop x into the gap         */
        printf("i=%d insert %2d: ", i, x);
        for (int k = 0; k < n; k++) printf("%d ", A[k]);
        printf("\n");
    }
    printf("comparisons = %d, shifts = %d\n", comps, shifts);
}

int main(void) {
    int A[] = {8, 5, 7, 3, 2};
    int n = sizeof(A) / sizeof(A[0]);
    print("before: ", A, n);
    InsertionSort(A, n);
    print("after:  ", A, n);

    int B[] = {2, 3, 5, 7, 8};
    printf("\nsorted input:\n");
    InsertionSort(B, 5);
    return 0;
}
