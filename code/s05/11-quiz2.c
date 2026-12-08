#include <stdio.h>

int main(void) {
    unsigned int x[4][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}, {10, 11, 12}};
    char *base = (char *)x;                     // pretend base is 2000
    printf("%ld, %ld, %ld\n",
           2000 + ((char *)(x + 3) - base),
           2000 + ((char *)*(x + 3) - base),
           2000 + ((char *)(*(x + 2) + 3) - base));
    return 0;
}
