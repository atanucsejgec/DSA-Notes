#include <stdio.h>
#include <stdlib.h>

void show(int A[], int n) {            /* A is really int *A */
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\n");
}

void doubleAll(int *A, int n) {        /* same thing, pointer notation */
    for (int i = 0; i < n; i++) A[i] *= 2;
}

int *makeArray(int n) {                /* returns a heap array */
    int *p = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) p[i] = i + 1;
    return p;
}

int main(void) {
    int A[5] = {2, 4, 6, 8, 10};
    doubleAll(A, 5);
    show(A, 5);                        /* caller's array changed */

    int *B = makeArray(4);
    show(B, 4);
    free(B);
    return 0;
}
