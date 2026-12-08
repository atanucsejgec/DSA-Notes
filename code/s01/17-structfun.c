#include <stdio.h>

struct Rectangle { int length, breadth; };

void initialise(struct Rectangle *r, int l, int b) { r->length = l; r->breadth = b; }
int area(struct Rectangle r)      { return r.length * r.breadth; }       /* only reads: by value */
int perimeter(struct Rectangle r) { return 2 * (r.length + r.breadth); }
void changeLength(struct Rectangle *r, int l) { r->length = l; }         /* modifies: by address */

int main(void) {
    struct Rectangle r;
    initialise(&r, 10, 5);
    printf("Area %d\nPerimeter %d\n", area(r), perimeter(r));
    changeLength(&r, 20);
    printf("New area %d\n", area(r));
    return 0;
}
