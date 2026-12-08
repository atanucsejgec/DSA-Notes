#include <stdio.h>

void swap(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}

void print(const char *s, int A[], int n) {
    printf("%s", s);
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
}

/* Bubble sort with flag: stops early if a pass makes no swap (adaptive) */
void BubbleSort(int A[], int n) {
    int comps = 0, swaps = 0;
    for (int i = 0; i < n - 1; i++) {          /* n-1 passes at most   */
        int flag = 0;
        for (int j = 0; j < n - 1 - i; j++) {  /* last i are in place  */
            comps++;
            if (A[j] > A[j + 1]) {
                swap(&A[j], &A[j + 1]);
                swaps++;
                flag = 1;
            }
        }
        printf("pass %d: ", i + 1);
        for (int k = 0; k < n; k++) printf("%d ", A[k]);
        printf("\n");
        if (flag == 0) break;                   /* already sorted */
    }
    printf("comparisons = %d, swaps = %d\n", comps, swaps);
}

int main(void) {
    int A[] = {8, 5, 7, 3, 2};
    int n = sizeof(A) / sizeof(A[0]);
    print("before: ", A, n);
    BubbleSort(A, n);
    print("after:  ", A, n);

    int B[] = {2, 3, 5, 7, 8};                  /* already sorted */
    printf("\nsorted input:\n");
    BubbleSort(B, 5);
    return 0;
}
