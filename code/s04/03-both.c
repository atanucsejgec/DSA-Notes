#include <stdio.h>

void fun(int n) {
    if (n > 0) {
        printf("call %d  ", n);
        fun(n - 1);
        printf("return %d  ", n);
    }
}

int main(void) {
    fun(3);
    printf("\n");
    return 0;
}
