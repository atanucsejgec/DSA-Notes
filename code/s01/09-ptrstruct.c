#include <stdio.h>
#include <stdlib.h>

struct Rectangle { int length, breadth; };

int main(void) {
    struct Rectangle r = {10, 5};
    struct Rectangle *p = &r;              /* pointer to a stack struct */
    p->length = 20;
    printf("r: %d x %d\n", (*p).length, p->breadth);

    struct Rectangle *q = (struct Rectangle *)malloc(sizeof(struct Rectangle));
    q->length = 15;                         /* struct object in the heap */
    q->breadth = 7;
    printf("heap: %d x %d, area %d\n", q->length, q->breadth, q->length * q->breadth);
    free(q);
    return 0;
}
