#include <stdio.h>
#include <stdlib.h>

struct Array { int *A; int size; int length; };

void Display(struct Array arr) {
    printf("Elements are: ");
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}
void Insert(struct Array *arr, int index, int x) {
    if (index >= 0 && index <= arr->length && arr->length < arr->size) {
        for (int i = arr->length; i > index; i--) arr->A[i] = arr->A[i - 1];
        arr->A[index] = x;
        arr->length++;
    }
}
int Delete(struct Array *arr, int index) {
    if (index < 0 || index >= arr->length) return -1;
    int x = arr->A[index];
    for (int i = index; i < arr->length - 1; i++) arr->A[i] = arr->A[i + 1];
    arr->length--;
    return x;
}
int LinearSearch(struct Array arr, int key) {
    for (int i = 0; i < arr.length; i++) if (arr.A[i] == key) return i;
    return -1;
}

int main(void) {
    struct Array arr;
    int ch, x, index;
    printf("Enter size of array: ");
    scanf("%d", &arr.size);
    arr.A = (int *)malloc(arr.size * sizeof(int));
    arr.length = 0;
    do {
        printf("\nMenu\n1. Insert\n2. Delete\n3. Search\n4. Display\n5. Exit\nEnter your choice: ");
        if (scanf("%d", &ch) != 1) break;
        switch (ch) {
        case 1: printf("Enter element and index: ");
                scanf("%d %d", &x, &index);
                Insert(&arr, index, x); break;
        case 2: printf("Enter index: ");
                scanf("%d", &index);
                printf("Deleted element is %d\n", Delete(&arr, index)); break;
        case 3: printf("Enter element to search: ");
                scanf("%d", &x);
                printf("Element index %d\n", LinearSearch(arr, x)); break;
        case 4: Display(arr);
        }
    } while (ch < 5);
    free(arr.A);
    return 0;
}
