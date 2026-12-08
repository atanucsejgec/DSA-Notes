#include <stdio.h>
#include <stdlib.h>

struct Array {
    int *A;      // pointer to heap array
    int size;    // capacity
    int length;  // number of elements present
};

void Display(struct Array arr) {
    printf("Elements are: ");
    for (int i = 0; i < arr.length; i++)
        printf("%d ", arr.A[i]);
    printf("\n");
}

int main(void) {
    struct Array arr;
    arr.size = 10;                               // in the video: scanf("%d", &arr.size);
    arr.A = (int *)malloc(arr.size * sizeof(int));
    arr.length = 0;

    int input[] = {8, 3, 7, 12, 6};              // in the video: read n and n elements
    int n = 5;
    for (int i = 0; i < n; i++)
        arr.A[i] = input[i];
    arr.length = n;

    Display(arr);
    printf("size=%d length=%d\n", arr.size, arr.length);
    free(arr.A);
    return 0;
}
