#include <stdio.h>

struct Rectangle {
    int length;
    int breadth;
};                       /* semicolon is required */

int main(void) {
    struct Rectangle r = {10, 5};      /* declare + initialise */
    r.length = 15;                     /* dot operator to access members */
    printf("Area = %d\n", r.length * r.breadth);
    printf("sizeof(struct Rectangle) = %zu\n", sizeof(struct Rectangle));
    return 0;
}
