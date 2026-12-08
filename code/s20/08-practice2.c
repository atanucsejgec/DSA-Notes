#include <stdio.h>
#define SIZE 10

int main(void) {
    int H[SIZE] = {0}, total = 0, n = 9;
    int A[] = {26, 30, 45, 23, 25, 43, 74, 19, 29};
    for (int k = 0; k < n; k++) {
        int i = 0;
        while (H[(A[k] % SIZE + i) % SIZE] != 0) i++;
        H[(A[k] % SIZE + i) % SIZE] = A[k];
        total += i + 1;                       // i occupied cells + 1 free cell
        printf("%d: %d probe(s)\n", A[k], i + 1);
    }
    printf("total = %d, lambda = %.1f\n", total, (double)n / SIZE);
    return 0;
}
