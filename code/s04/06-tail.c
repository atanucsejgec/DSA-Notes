#include <stdio.h>

void tailRec(int n) {          // recursion
    if (n > 0) {
        printf("%d ", n);
        tailRec(n - 1);
    }
}

void tailLoop(int n) {         // the same as a loop
    while (n > 0) {
        printf("%d ", n);
        n--;
    }
}

int main(void) {
    tailRec(3);  printf("| ");
    tailLoop(3); printf("\n");
    return 0;
}
