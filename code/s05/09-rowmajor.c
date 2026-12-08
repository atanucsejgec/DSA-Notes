#include <stdio.h>

int main(void) {
    int A[3][4];
    int n = 4, w = sizeof(int);
    char *L0 = (char *)&A[0][0];
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 4; j += 3) {
            long real = (char *)&A[i][j] - L0;      // bytes from the start
            long formula = (long)(i * n + j) * w;
            printf("A[%d][%d]: real %2ld, formula %2ld %s\n", i, j, real, formula,
                   real == formula ? "OK" : "WRONG");
        }
    return 0;
}
