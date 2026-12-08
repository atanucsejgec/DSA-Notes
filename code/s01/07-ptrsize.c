#include <stdio.h>

struct Rectangle { int length, breadth; };

int main(void) {
    int *p1; char *p2; float *p3; double *p4; struct Rectangle *p5;
    printf("%zu %zu %zu %zu %zu\n", sizeof(p1), sizeof(p2), sizeof(p3), sizeof(p4), sizeof(p5));
    return 0;
}
