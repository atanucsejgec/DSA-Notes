#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *A = (int *)malloc(5 * sizeof(int));
    for (int i = 0; i <= 5; i++)     /* bug: <= writes A[5] */
        A[i] = i;
    printf("%d\n", A[0]);
    free(A);
    return 0;
}
