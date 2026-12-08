#include <stdio.h>

int fact(int n) { return n == 0 ? 1 : fact(n - 1) * n; }

int C(int n, int r) {              // formula: O(n)
    return fact(n) / (fact(r) * fact(n - r));
}

int NCR(int n, int r) {            // Pascal: tree recursion, O(2^n)
    if (r == 0 || n == r) return 1;
    return NCR(n - 1, r - 1) + NCR(n - 1, r);
}

int main(void) {
    printf("%d %d\n", C(5, 2), NCR(5, 2));
    for (int n = 0; n <= 4; n++) {        // print the triangle
        for (int r = 0; r <= n; r++) printf("%d ", NCR(n, r));
        printf("\n");
    }
    return 0;
}
