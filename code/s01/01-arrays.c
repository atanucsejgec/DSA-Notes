#include <stdio.h>

int main(void) {
    int A[5] = {2, 4, 6, 8, 10};
    int n = sizeof(A) / sizeof(A[0]);   /* number of elements */

    printf("size of A = %zu bytes, n = %d\n", sizeof(A), n);
    for (int i = 0; i < n; i++)
        printf("A[%d] = %d\n", i, A[i]);

    /* A[i] is the same as *(A + i) and even i[A] */
    printf("A[2]=%d  *(A+2)=%d  2[A]=%d\n", A[2], *(A + 2), 2[A]);
    return 0;
}
