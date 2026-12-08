#include <stdio.h>

int fun(int n) {
    int x = 1, k;
    if (n == 1) return x;
    for (k = 1; k < n; ++k)
        x = x + fun(k) * fun(n - k);
    return x;
}

int main(void) {
    for (int n = 1; n <= 5; n++) printf("fun(%d) = %d\n", n, fun(n));
    return 0;
}
