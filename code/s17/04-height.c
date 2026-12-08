#include <stdio.h>

/* height h = number of edges on the longest root-to-leaf path */
long power(long b, int e) {
    long r = 1;
    while (e--) r *= b;
    return r;
}

int main(void) {
    printf("h  2-3 min  2-3 max  2-3-4 max\n");
    for (int h = 0; h <= 4; h++) {
        long min23 = power(2, h + 1) - 1;   /* every node 1 key, 2 children */
        long max23 = power(3, h + 1) - 1;   /* every node 2 keys, 3 children */
        long max234 = power(4, h + 1) - 1;  /* every node 3 keys, 4 children */
        printf("%d  %7ld  %7ld  %9ld\n", h, min23, max23, max234);
    }
    return 0;
}
