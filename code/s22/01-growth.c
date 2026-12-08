#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%6s %8s %8s %8s %10s %10s %12s\n", "n", "log n", "sqrt n", "n", "n log n", "n^2", "2^n");
    int ns[] = {2, 10, 20, 30};
    for (int i = 0; i < 4; i++) {
        double n = ns[i];
        printf("%6.0f %8.1f %8.1f %8.0f %10.0f %10.0f %12.0f\n",
               n, log2(n), sqrt(n), n, n * log2(n), n * n, pow(2, n));
    }
    return 0;
}
