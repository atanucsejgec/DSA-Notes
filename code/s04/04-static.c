#include <stdio.h>

int fun(int n) {
    static int x = 0;      // one copy for all calls
    if (n > 0) {
        x++;
        return fun(n - 1) + x;
    }
    return 0;
}

int main(void) {
    int r;
    r = fun(5);
    printf("%d\n", r);
    r = fun(5);            // x is NOT reset to 0
    printf("%d\n", r);
    return 0;
}
