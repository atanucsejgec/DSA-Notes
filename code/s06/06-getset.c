#include <stdio.h>

struct Array { int A[10]; int size; int length; };

int Get(struct Array arr, int index) {
    if (index >= 0 && index < arr.length) return arr.A[index];
    return -1;
}
void Set(struct Array *arr, int index, int x) {
    if (index >= 0 && index < arr->length) arr->A[index] = x;
}
int Max(struct Array arr) {
    int max = arr.A[0];
    for (int i = 1; i < arr.length; i++)
        if (arr.A[i] > max) max = arr.A[i];
    return max;
}
int Min(struct Array arr) {
    int min = arr.A[0];
    for (int i = 1; i < arr.length; i++)
        if (arr.A[i] < min) min = arr.A[i];
    return min;
}
int Sum(struct Array arr) {
    int s = 0;
    for (int i = 0; i < arr.length; i++) s += arr.A[i];
    return s;
}
int RSum(int a[], int n) {            // recursive: sum of a[0..n]
    if (n < 0) return 0;
    return RSum(a, n - 1) + a[n];
}
float Avg(struct Array arr) { return (float)Sum(arr) / arr.length; }

int main(void) {
    struct Array arr = {{8, 3, 9, 15, 6, 10, 7, 2, 12, 4}, 10, 10};
    printf("Get(3)=%d\n", Get(arr, 3));
    Set(&arr, 3, 1);
    printf("after Set(3,1): Get(3)=%d\n", Get(arr, 3));
    printf("Max=%d Min=%d\n", Max(arr), Min(arr));
    printf("Sum=%d RSum=%d Avg=%.1f\n", Sum(arr), RSum(arr.A, arr.length - 1), Avg(arr));
    return 0;
}
