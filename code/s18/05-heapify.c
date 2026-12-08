#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

/* push H[i] down inside heap H[1..n] */
void Adjust(int H[], int i, int n) {
    int j = 2 * i;                       /* left child */
    while (j <= n) {
        if (j < n && H[j + 1] > H[j])
            j++;                         /* bigger child */
        if (H[i] >= H[j])
            break;                       /* already in place */
        swap(&H[i], &H[j]);
        i = j;
        j = 2 * i;
    }
}

void Heapify(int H[], int n) {
    for (int i = n / 2; i >= 1; i--) {   /* last non-leaf ... root */
        Adjust(H, i, n);
        printf("i=%d: ", i);
        for (int k = 1; k <= n; k++) printf("%d ", H[k]);
        printf("\n");
    }
}

int main(void) {
    int H[] = {0, 10, 20, 15, 12, 40, 25, 18};
    int n = 7;
    Heapify(H, n);

    int V[] = {0, 5, 10, 30, 20, 35, 40, 15};   /* the video's example */
    printf("video:\n");
    Heapify(V, 7);
    return 0;
}
