#include <stdio.h>

int main(void) {
    int n = 100;
    long c;

    c = 0; for (int i = 0; i < n; i++) c++;
    printf("i++            : %ld\n", c);

    c = 0; for (int i = 0; i < n; i += 2) c++;
    printf("i += 2         : %ld\n", c);

    c = 0; for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) c++;
    printf("nested n x n   : %ld\n", c);

    c = 0; for (int i = 0; i < n; i++) for (int j = 0; j < i; j++) c++;
    printf("j < i          : %ld  (n(n-1)/2 = %d)\n", c, n * (n - 1) / 2);

    c = 0; for (int i = 1, p = 0; p <= n; i++) { p += i; c++; }
    printf("p += i         : %ld  (about sqrt(2n))\n", c);

    c = 0; for (int i = 1; i < n; i *= 2) c++;
    printf("i *= 2         : %ld  (log2 100 = 6.64)\n", c);

    c = 0; for (int i = n; i >= 1; i /= 2) c++;
    printf("i /= 2         : %ld\n", c);

    c = 0; for (int i = 0; i * i < n; i++) c++;
    printf("i*i < n        : %ld  (sqrt 100 = 10)\n", c);

    c = 0; for (int i = 0; i < n; i++) for (int j = 1; j < n; j *= 2) c++;
    printf("n * log n      : %ld\n", c);
    return 0;
}
