#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int A[5] = {2, 4, 6, 8, 10};             // stack
    int *p = (int *)malloc(5 * sizeof(int)); // heap
    p[0] = 3; p[1] = 5; p[2] = 7; p[3] = 9; p[4] = 11;

    for (int i = 0; i < 5; i++) printf("%d ", A[i]);
    printf("\n");
    for (int i = 0; i < 5; i++) printf("%d ", p[i]);
    printf("\n");

    printf("sizeof(A) = %zu, sizeof(p) = %zu\n", sizeof(A), sizeof(p));
    free(p);
    return 0;
}
