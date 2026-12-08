#include <stdio.h>

int main(void) {
    int A[5] = {2, 4, 6, 8, 10};
    for (int i = 0; i < 5; i++)
        printf("A[%d] = %2d at %p\n", i, A[i], (void *)&A[i]);
    return 0;
}
