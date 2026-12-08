#include <stdio.h>

struct Array { int A[10]; int size; int length; };

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}

int Delete(struct Array *arr, int index) {
    if (index >= 0 && index < arr->length) {
        int x = arr->A[index];
        for (int i = index; i < arr->length - 1; i++)
            arr->A[i] = arr->A[i + 1];      // shift left
        arr->length--;
        return x;
    }
    return -1;   // invalid index
}

int main(void) {
    struct Array arr = {{8, 3, 7, 12, 6, 9}, 10, 6};
    printf("deleted %d\n", Delete(&arr, 2));
    Display(arr);
    printf("deleted %d\n", Delete(&arr, 4));   // last element: no shifting
    Display(arr);
    printf("deleted %d\n", Delete(&arr, 9));   // invalid
    return 0;
}
