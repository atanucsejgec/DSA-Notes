#include <stdio.h>

int main(void) {
    int n;
    printf("Enter size: ");
    scanf("%d", &n);
    int A[n];                      /* variable-length array: no initialiser allowed */
    for (int i = 0; i < n; i++)    /* so fill it yourself */
        A[i] = (i + 1) * 2;
    for (int i = 0; i < n; i++)
        printf("%d ", A[i]);
    printf("\n");
    return 0;
}
