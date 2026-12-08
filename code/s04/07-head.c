#include <stdio.h>

void headRec(int n) {
    if (n > 0) {
        headRec(n - 1);
        printf("%d ", n);
    }
}

void headLoop(int n) {
    int i = 1;
    while (i <= n) {
        printf("%d ", i);
        i++;
    }
}

int main(void) {
    headRec(3);  printf("| ");
    headLoop(3); printf("\n");
    return 0;
}
