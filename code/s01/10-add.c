#include <stdio.h>

int add(int a, int b);          /* prototype; a, b are formal parameters */

int main(void) {
    int x = 10, y = 5, z;
    z = add(x, y);              /* call; x, y are actual parameters */
    printf("sum is %d\n", z);
    return 0;
}

int add(int a, int b) {         /* definition */
    int c = a + b;
    return c;
}
