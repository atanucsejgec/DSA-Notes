#include <stdio.h>

/* H[1..n] is a max heap. Insert H[n+1] (already placed at the end). */
void Insert(int H[], int n) {
    int i = n + 1;          /* index of the new element   */
    int temp = H[i];
    while (i > 1 && temp > H[i / 2]) {
        H[i] = H[i / 2];    /* move parent down           */
        i = i / 2;          /* go up one level            */
    }
    H[i] = temp;
}

void Print(int H[], int n) {
    for (int i = 1; i <= n; i++) printf("%d ", H[i]);
    printf("\n");
}

int main(void) {
    /* index 0 unused: Abdul Bari's 1-based heap */
    int H[10] = {0, 50, 30, 20, 15, 10, 8, 16};
    int n = 7;
    printf("before: "); Print(H, n);
    H[n + 1] = 60;          /* put new key at the first free slot */
    Insert(H, n);
    n++;
    printf("after : "); Print(H, n);
    return 0;
}
