#include <stdio.h>

int main(void) {
    int length = 10, breadth = 5;
    int area = length * breadth;
    int peri = 2 * (length + breadth);
    printf("Area %d\nPerimeter %d\n", area, peri);
    return 0;
}
