#include <stdio.h>

int x = 0;                 // global: same behaviour as static

int fun(int n) {
    if (n > 0) {
        x++;
        return fun(n - 1) + x;
    }
    return 0;
}

int main(void) {
    printf("%d\n", fun(5));
    x = 0;                 // reset it yourself if you want 25 again
    printf("%d\n", fun(5));
    return 0;
}
