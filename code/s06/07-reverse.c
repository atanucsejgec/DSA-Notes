#include <stdio.h>
#include <stdlib.h>

struct Array { int A[10]; int size; int length; };

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}
void Reverse(struct Array *arr) {            // method 1: auxiliary array
    int *B = (int *)malloc(arr->length * sizeof(int));
    for (int i = arr->length - 1, j = 0; i >= 0; i--, j++) B[j] = arr->A[i];
    for (int i = 0; i < arr->length; i++) arr->A[i] = B[i];
    free(B);
}
void Reverse2(struct Array *arr) {           // method 2: swap in place
    for (int i = 0, j = arr->length - 1; i < j; i++, j--) {
        int t = arr->A[i]; arr->A[i] = arr->A[j]; arr->A[j] = t;
    }
}
void LeftShift(struct Array *arr) {
    for (int i = 0; i < arr->length - 1; i++) arr->A[i] = arr->A[i + 1];
    arr->A[arr->length - 1] = 0;
}
void LeftRotate(struct Array *arr) {
    int first = arr->A[0];
    for (int i = 0; i < arr->length - 1; i++) arr->A[i] = arr->A[i + 1];
    arr->A[arr->length - 1] = first;
}
void RightRotate(struct Array *arr) {
    int last = arr->A[arr->length - 1];
    for (int i = arr->length - 1; i > 0; i--) arr->A[i] = arr->A[i - 1];
    arr->A[0] = last;
}

int main(void) {
    struct Array arr = {{8, 3, 9, 15, 6, 10}, 10, 6};
    Reverse(&arr);     printf("Reverse    : "); Display(arr);
    Reverse2(&arr);    printf("Reverse2   : "); Display(arr);
    LeftRotate(&arr);  printf("LeftRotate : "); Display(arr);
    RightRotate(&arr); printf("RightRotate: "); Display(arr);
    LeftShift(&arr);   printf("LeftShift  : "); Display(arr);
    return 0;
}
