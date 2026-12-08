#include <stdio.h>

struct Array { int A[10]; int size; int length; };

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}

int LinearSearch(struct Array arr, int key) {
    for (int i = 0; i < arr.length; i++)
        if (key == arr.A[i]) return i;
    return -1;
}

int LinearTransposition(struct Array *arr, int key) {
    for (int i = 0; i < arr->length; i++)
        if (key == arr->A[i]) {
            if (i > 0) { swap(&arr->A[i], &arr->A[i - 1]); return i - 1; }
            return i;
        }
    return -1;
}

int LinearMoveToFront(struct Array *arr, int key) {
    for (int i = 0; i < arr->length; i++)
        if (key == arr->A[i]) { swap(&arr->A[i], &arr->A[0]); return 0; }
    return -1;
}

int main(void) {
    struct Array arr = {{8, 9, 10, 4, 15, 6}, 10, 6};
    printf("LinearSearch(4)  = %d\n", LinearSearch(arr, 4));
    printf("LinearSearch(99) = %d\n", LinearSearch(arr, 99));

    printf("Transposition(15) -> now at %d : ", LinearTransposition(&arr, 15));
    Display(arr);
    printf("Transposition(15) -> now at %d : ", LinearTransposition(&arr, 15));
    Display(arr);
    printf("MoveToFront(15)   -> now at %d : ", LinearMoveToFront(&arr, 15));
    Display(arr);
    return 0;
}
