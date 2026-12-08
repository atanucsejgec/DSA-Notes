#include <stdio.h>

void Insert(int H[], int n) {      /* H[1..n-1] is a heap, add H[n] */
    int i = n, temp = H[n];
    while (i > 1 && temp > H[i / 2]) {
        H[i] = H[i / 2];
        i = i / 2;
    }
    H[i] = temp;
}

/* Delete the root of heap H[1..n]. The deleted max is stored in H[n]. */
int Delete(int H[], int n) {
    int val = H[1];
    H[1] = H[n];                   /* last element goes to the root */
    H[n] = val;                    /* free slot keeps the deleted max */
    int i = 1, j = 2 * i;          /* j = left child */
    while (j <= n - 1) {           /* heap is now H[1..n-1] */
        if (j < n - 1 && H[j + 1] > H[j])
            j = j + 1;             /* j = bigger child */
        if (H[i] < H[j]) {
            int t = H[i]; H[i] = H[j]; H[j] = t;
            i = j;
            j = 2 * j;
        } else
            break;
    }
    return val;
}

void Print(int H[], int from, int to) {
    for (int i = from; i <= to; i++) printf("%d ", H[i]);
}

int main(void) {
    int H[] = {0, 14, 15, 5, 20, 30, 8, 40};
    int n = 7;

    for (int i = 2; i <= n; i++)   /* 1. create heap: O(n log n) */
        Insert(H, i);
    printf("heap   : "); Print(H, 1, n); printf("\n");

    for (int i = n; i > 1; i--) {  /* 2. delete n-1 times */
        int x = Delete(H, i);
        printf("del %2d : ", x); Print(H, 1, i - 1);
        printf("| "); Print(H, i, n); printf("\n");
    }
    printf("sorted : "); Print(H, 1, n); printf("\n");
    return 0;
}
