#include <stdio.h>

int main(void) {
    for (long n = 5; n <= 20; n += 5) {
        long s1 = 0, s2 = 0;
        for (long i = 1; i <= n; i++) {
            s1 += i;                          // sum of i
            s2 += i * (1L << i);              // sum of i * 2^i
        }
        printf("n=%2ld  sum i=%3ld  n(n+1)/2=%3ld  sum i*2^i=%9ld  (n-1)2^(n+1)+2=%9ld\n",
               n, s1, n * (n + 1) / 2, s2, (n - 1) * (1L << (n + 1)) + 2);
    }
    return 0;
}
