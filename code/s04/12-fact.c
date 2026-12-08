#include <stdio.h>

int fact(int n) {
    if (n == 0) return 1;
    return fact(n - 1) * n;
}

int ifact(int n) {
    int f = 1;
    for (int i = 1; i <= n; i++) f *= i;
    return f;
}

int main(void) {
    printf("%d %d\n", fact(5), ifact(5));
    return 0;
}
