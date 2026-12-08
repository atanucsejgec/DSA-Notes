#include <stdio.h>

int main(void) {
    int A[6] = {4, 9, 2, 7, 1, 3};
    int max = A[0];
    for (int i = 1; i < 6; i++)
        if (A[i] > max) max = A[i];
    printf("max = %d\n", max);
    return 0;
}
