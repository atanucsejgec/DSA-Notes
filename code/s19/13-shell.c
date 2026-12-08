#include <stdio.h>

void ShellSort(int A[], int n) {
    for (int gap = n / 2; gap >= 1; gap /= 2) {
        /* insertion sort on elements that are 'gap' apart */
        for (int i = gap; i < n; i++) {
            int temp = A[i];
            int j = i - gap;
            while (j >= 0 && A[j] > temp) {
                A[j + gap] = A[j];
                j = j - gap;
            }
            A[j + gap] = temp;
        }
        printf("gap %d: ", gap);
        for (int k = 0; k < n; k++) printf("%d ", A[k]);
        printf("\n");
    }
}

int main(void) {
    int A[] = {9, 5, 16, 8, 13, 6, 12, 10, 4, 2, 3};
    int n = sizeof(A) / sizeof(A[0]);
    ShellSort(A, n);
    return 0;
}
