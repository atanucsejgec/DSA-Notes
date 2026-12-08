#include <stdio.h>

struct Array { int A[20]; int size; int length; };

int BinarySearch(struct Array arr, int key) {     // iterative
    int l = 0, h = arr.length - 1;
    while (l <= h) {
        int mid = (l + h) / 2;
        if (key == arr.A[mid]) return mid;
        else if (key < arr.A[mid]) h = mid - 1;
        else l = mid + 1;
    }
    return -1;
}

int RBinSearch(int a[], int l, int h, int key) {   // recursive (tail recursion)
    if (l <= h) {
        int mid = (l + h) / 2;
        if (key == a[mid]) return mid;
        else if (key < a[mid]) return RBinSearch(a, l, mid - 1, key);
        else return RBinSearch(a, mid + 1, h, key);
    }
    return -1;
}

int main(void) {
    struct Array arr = {{4, 8, 10, 15, 18, 21, 24, 27, 29, 33, 34, 37, 39, 41, 43}, 20, 15};
    printf("Iterative: 18 at %d, 43 at %d, 25 at %d\n",
           BinarySearch(arr, 18), BinarySearch(arr, 43), BinarySearch(arr, 25));
    printf("Recursive: 18 at %d, 4 at %d, 50 at %d\n",
           RBinSearch(arr.A, 0, arr.length - 1, 18),
           RBinSearch(arr.A, 0, arr.length - 1, 4),
           RBinSearch(arr.A, 0, arr.length - 1, 50));
    return 0;
}
