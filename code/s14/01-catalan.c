#include <stdio.h>

// T(n) = sum over i of T(i-1) * T(n-i), T(0) = 1  (dynamic programming)
int main(void) {
    long long T[11] = {1};
    for (int n = 1; n <= 10; n++) {
        T[n] = 0;
        for (int i = 1; i <= n; i++)
            T[n] += T[i - 1] * T[n - i];
    }
    long long fact = 1;
    for (int n = 1; n <= 6; n++) {
        fact *= n;
        printf("n=%d  shapes=%lld  labelled=%lld\n", n, T[n], T[n] * fact);
    }
    return 0;
}
