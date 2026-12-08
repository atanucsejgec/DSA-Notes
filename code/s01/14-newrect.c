#include <stdio.h>
#include <stdlib.h>

struct Rectangle { int length, breadth; };

struct Rectangle *createRect(int l, int b) {
    struct Rectangle *p = (struct Rectangle *)malloc(sizeof(struct Rectangle));
    p->length = l;
    p->breadth = b;
    return p;
}

int main(void) {
    struct Rectangle *r = createRect(10, 5);
    printf("%d x %d\n", r->length, r->breadth);
    free(r);
    return 0;
}
