#include <stdio.h>

/* 1-based MIN heap: just flip the comparisons */
void Insert(int H[], int n) {
    int i = n, temp = H[n];
    while (i > 1 && temp < H[i / 2]) {    /* < instead of > */
        H[i] = H[i / 2];
        i /= 2;
    }
    H[i] = temp;
}

int DeleteMin(int H[], int n) {           /* heap H[1..n] */
    int val = H[1];
    H[1] = H[n];
    n--;
    int i = 1, j = 2;
    while (j <= n) {
        if (j < n && H[j + 1] < H[j]) j++; /* smaller child */
        if (H[i] <= H[j]) break;
        int t = H[i]; H[i] = H[j]; H[j] = t;
        i = j; j = 2 * i;
    }
    return val;
}

int main(void) {
    int H[] = {0, 40, 10, 30, 5, 20};
    int n = 5;
    for (int i = 2; i <= n; i++) Insert(H, i);
    for (int i = 1; i <= n; i++) printf("%d ", H[i]);
    printf("\n");
    while (n > 0) printf("%d ", DeleteMin(H, n--));
    printf("\n");
    return 0;
}
