#include <stdio.h>

int pow1(int m, int n) {           // n multiplications: O(n)
    if (n == 0) return 1;
    return pow1(m, n - 1) * m;
}

int pow2(int m, int n) {           // about log2(n) calls: O(log n)
    if (n == 0) return 1;
    if (n % 2 == 0)
        return pow2(m * m, n / 2);
    return m * pow2(m * m, (n - 1) / 2);
}

int main(void) {
    printf("%d %d\n", pow1(2, 9), pow2(2, 9));
    return 0;
}
