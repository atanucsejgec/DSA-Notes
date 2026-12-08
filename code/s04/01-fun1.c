#include <stdio.h>

void fun1(int n) {
    if (n > 0) {
        printf("%d ", n);   // before the call
        fun1(n - 1);
    }
}

int main(void) {
    int x = 3;
    fun1(x);
    printf("\n");
    return 0;
}
