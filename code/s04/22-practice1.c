#include <stdio.h>

int digitSum(int n) {
    if (n == 0) return 0;
    return digitSum(n / 10) + n % 10;
}

void printReverse(int n) {      // calling phase prints
    if (n == 0) return;
    printf("%d ", n % 10);
    printReverse(n / 10);
}

void printForward(int n) {      // returning phase prints
    if (n == 0) return;
    printForward(n / 10);
    printf("%d ", n % 10);
}

int main(void) {
    printf("%d\n", digitSum(2048));
    printReverse(2048); printf("\n");
    printForward(2048); printf("\n");
    return 0;
}
