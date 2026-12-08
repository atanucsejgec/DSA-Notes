#include <stdio.h>

void TOH(int n, int A, int B, int C) {   // move n disks from A to C using B
    if (n > 0) {
        TOH(n - 1, A, C, B);
        printf("(%d,%d) ", A, C);
        TOH(n - 1, B, A, C);
    }
}

int main(void) {
    TOH(3, 1, 2, 3);
    printf("\n");
    return 0;
}
