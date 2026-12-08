#include <stdio.h>

int main(void) {
    int n = 64;
    long a = 0, b = 0, c = 0, d = 0, e = 0;

    for (int i = 0; i < n; i++) a++;                       // n
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) b++;                   // n * n
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++) c++;                   // 0+1+..+(n-1) = n(n-1)/2
    for (int i = 1; i < n; i = i * 2) d++;                 // log2 n
    for (int i = 0; i < n; i++)
        for (int j = 1; j < n; j = j * 2) e++;             // n log n

    printf("n = %d\n", n);
    printf("single loop      : %ld  -> O(n)\n", a);
    printf("nested loops     : %ld  -> O(n^2)\n", b);
    printf("triangle loops   : %ld  -> O(n^2)\n", c);
    printf("doubling loop    : %ld  -> O(log n)\n", d);
    printf("n times doubling : %ld  -> O(n log n)\n", e);
    return 0;
}
