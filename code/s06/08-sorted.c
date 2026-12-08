#include <stdio.h>

struct Array { int A[12]; int size; int length; };

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}
void InsertSort(struct Array *arr, int x) {
    if (arr->length == arr->size) return;
    int i = arr->length - 1;
    while (i >= 0 && arr->A[i] > x) {
        arr->A[i + 1] = arr->A[i];
        i--;
    }
    arr->A[i + 1] = x;
    arr->length++;
}
int isSorted(struct Array arr) {
    for (int i = 0; i < arr.length - 1; i++)
        if (arr.A[i] > arr.A[i + 1]) return 0;
    return 1;
}
void Rearrange(struct Array *arr) {          // negatives on the left
    int i = 0, j = arr->length - 1;
    while (i < j) {
        while (arr->A[i] < 0) i++;
        while (arr->A[j] >= 0) j--;
        if (i < j) { int t = arr->A[i]; arr->A[i] = arr->A[j]; arr->A[j] = t; }
    }
}

int main(void) {
    struct Array s = {{4, 8, 13, 16, 20, 25, 28, 33}, 12, 8};
    InsertSort(&s, 18);
    printf("insert 18 : "); Display(s);
    printf("isSorted  : %d\n", isSorted(s));

    struct Array m = {{-6, 3, -8, 10, 5, -7, -9, 12, -4, 2}, 12, 10};
    printf("isSorted  : %d\n", isSorted(m));
    Rearrange(&m);
    printf("rearranged: "); Display(m);
    return 0;
}
