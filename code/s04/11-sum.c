#include <stdio.h>

int sumRec(int n) {                 // O(n) time, O(n) stack
    if (n == 0) return 0;
    return sumRec(n - 1) + n;
}

int sumLoop(int n) {                // O(n) time, O(1) space
    int s = 0;
    for (int i = 1; i <= n; i++) s += i;
    return s;
}

int sumFormula(int n) {             // O(1): the best
    return n * (n + 1) / 2;
}

int main(void) {
    printf("%d %d %d\n", sumRec(5), sumLoop(5), sumFormula(5));
    return 0;
}
