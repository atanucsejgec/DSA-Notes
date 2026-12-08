#include <stdio.h>

int main(void) {
    for (int n = 16; n <= 1024; n *= 4) {
        long k = 0;
        for (int i = n; i > 0; i /= 2)
            for (int j = 0; j < i; j++) k++;
        printf("n = %4d  steps = %4ld  (2n - 1 = %4d)\n", n, k, 2 * n - 1);
    }
    return 0;
}
