#include <stdio.h>

#define N 5
int A[2 * N - 1] = {2, 3, 4, 5, 6,     /* first row          */
                    7, 8, 9, 10};      /* first column, i>=2 */

int Get(int i, int j) {
    if (i <= j) return A[j - i];
    return A[N + i - j - 1];
}

int main(void) {
    for (int i = 1; i <= N; i++) {
        for (int j = 1; j <= N; j++)
            printf("%3d", Get(i, j));
        printf("\n");
    }
    return 0;
}
