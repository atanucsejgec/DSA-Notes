#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p, *q;
    p = (int *)malloc(5 * sizeof(int));
    p[0] = 3; p[1] = 5; p[2] = 7; p[3] = 9; p[4] = 11;

    q = (int *)malloc(10 * sizeof(int));  // 1. bigger array
    for (int i = 0; i < 5; i++)           // 2. copy
        q[i] = p[i];
    free(p);                              // 3. release old memory
    p = q;                                //    p now points to the big one
    q = NULL;

    p[5] = 13;                            // room for more
    for (int i = 0; i < 6; i++) printf("%d ", p[i]);
    printf("\n");
    free(p);
    return 0;
}
