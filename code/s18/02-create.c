#include <stdio.h>

void Insert(int H[], int n) {   /* H[1..n-1] is a heap, add H[n] */
    int i = n, temp = H[n];
    while (i > 1 && temp > H[i / 2]) {
        H[i] = H[i / 2];
        i = i / 2;
    }
    H[i] = temp;
}

void Print(int H[], int n) {
    for (int i = 1; i <= n; i++) printf("%d ", H[i]);
    printf("\n");
}

int main(void) {
    int H[] = {0, 10, 20, 30, 25, 5, 40, 35};
    int n = 7;
    for (int i = 2; i <= n; i++) {   /* H[1] alone is already a heap */
        int key = H[i];
        Insert(H, i);
        printf("insert %2d -> ", key);
        Print(H, i);
    }
    return 0;
}
