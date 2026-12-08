#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = (int *)malloc(5 * sizeof(int));   /* 5 ints in the heap */
    if (p == NULL) return 1;
    for (int i = 0; i < 5; i++)
        p[i] = (i + 1) * 10;                   /* use it like an array */
    for (int i = 0; i < 5; i++)
        printf("%d ", p[i]);
    printf("\n");
    free(p);                                   /* give it back */
    p = NULL;
    return 0;
}
