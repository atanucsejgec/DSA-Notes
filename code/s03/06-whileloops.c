#include <stdio.h>

int main(void) {
    int a = 1, b = 1000, steps = 0;
    while (a < b) { a = a * 2; steps++; }
    printf("doubling to 1000: %d steps\n", steps);

    int m = 16, n = 2;
    steps = 0;
    while (m != n) {
        if (m > n) m = m - n; else n = n - m;
        steps++;
    }
    printf("gcd = %d after %d subtractions\n", m, steps);
    return 0;
}
