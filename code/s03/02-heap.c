#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = (int *)malloc(5 * sizeof(int));   // C version of new int[5]
    for (int i = 0; i < 5; i++) p[i] = i + 1;
    printf("%d %d\n", p[0], p[4]);
    free(p);        // 1. release the heap block
    p = NULL;       // 2. then stop pointing at it
    return 0;
}
