#include <stdio.h>

void fun2(int n) {
    if (n > 0) {
        fun2(n - 1);
        printf("%d ", n);   // after the call: runs while returning
    }
}

int main(void) {
    fun2(3);
    printf("\n");
    return 0;
}
