#include <stdio.h>

int main(void) {
    int A[5];                       // garbage values (local, not initialised)
    int B[5] = {2, 4, 6, 8, 10};    // all given
    int C[5] = {2, 4};              // rest become 0
    int D[5] = {0};                 // all 0
    int E[] = {2, 4, 6, 8, 10, 12}; // size taken from the list: 6

    A[0] = 1;                       // only A[0] is set; do not read A[1..4]
    printf("A[0] = %d\n", A[0]);
    printf("C: "); for (int i = 0; i < 5; i++) printf("%d ", C[i]); printf("\n");
    printf("D: "); for (int i = 0; i < 5; i++) printf("%d ", D[i]); printf("\n");
    printf("size of E = %zu bytes, %zu elements\n", sizeof(E), sizeof(E) / sizeof(E[0]));

    // four ways to reach the same element
    printf("%d %d %d %d\n", B[2], 2[B], *(B + 2), *(2 + B));
    return 0;
}
