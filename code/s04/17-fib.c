#include <stdio.h>

int F[50];                 // memo table, -1 = not computed yet
int calls = 0;

int rfib(int n) {          // plain tree recursion: O(2^n)
    calls++;
    if (n <= 1) return n;
    return rfib(n - 2) + rfib(n - 1);
}

int mfib(int n) {          // memoization: O(n)
    calls++;
    if (n <= 1) { F[n] = n; return n; }
    if (F[n - 2] == -1) F[n - 2] = mfib(n - 2);
    if (F[n - 1] == -1) F[n - 1] = mfib(n - 1);
    F[n] = F[n - 2] + F[n - 1];
    return F[n];
}

int ifib(int n) {          // loop: O(n) time, O(1) space
    int t0 = 0, t1 = 1, s = n;
    for (int i = 2; i <= n; i++) {
        s = t0 + t1;
        t0 = t1;
        t1 = s;
    }
    return s;
}

int main(void) {
    int r = rfib(10);
    printf("rfib(10) = %d, calls = %d\n", r, calls);
    for (int i = 0; i < 50; i++) F[i] = -1;
    calls = 0;
    r = mfib(10);
    printf("mfib(10) = %d, calls = %d\n", r, calls);
    printf("ifib(10) = %d\n", ifib(10));
    return 0;
}
