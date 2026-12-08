#include <stdio.h>

int addr(int L0, int w, int m, int n, int i, int j, int rowMajor) {
    return rowMajor ? L0 + (i * n + j) * w
                    : L0 + (j * m + i) * w;
}

int main(void) {
    printf("A[1][2]: row %d, col %d\n", addr(200, 2, 3, 4, 1, 2, 1), addr(200, 2, 3, 4, 1, 2, 0));
    printf("A[2][3]: row %d, col %d\n", addr(200, 2, 3, 4, 2, 3, 1), addr(200, 2, 3, 4, 2, 3, 0));
    return 0;
}
