#include <stdio.h>

double eRec(int x, int n) {          // recursive Horner
    static double s = 1;
    if (n == 0) return s;
    s = 1 + x * s / n;
    return eRec(x, n - 1);           // tail recursion
}

double eLoop(int x, int n) {         // iterative Horner
    double s = 1;
    for (; n > 0; n--)
        s = 1 + x * s / n;
    return s;
}

int main(void) {
    printf("%lf %lf\n", eRec(1, 10), eLoop(1, 10));
    return 0;
}
