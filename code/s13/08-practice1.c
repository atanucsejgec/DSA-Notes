#include <stdio.h>

int count(int front, int rear, int size) {
    return (rear - front + size) % size;
}

int main(void) {
    printf("%d\n", count(0, 4, 5));   // 4 elements, full
    printf("%d\n", count(2, 1, 5));   // wrapped: indexes 3,4,0,1
    printf("%d\n", count(3, 3, 5));   // empty
    return 0;
}
