#include <stdio.h>

int main(void) {
    int A[] = {3, 6, 8, 8, 10, 12, 15, 15, 15, 20};
    int n = 10;

    printf("Sorted, print once:");
    int last = 0;
    for (int i = 0; i < n - 1; i++)
        if (A[i] == A[i + 1] && A[i] != last) { printf(" %d", A[i]); last = A[i]; }
    printf("\n");

    printf("Sorted, counting  :");
    for (int i = 0; i < n - 1; i++)
        if (A[i] == A[i + 1]) {
            int j = i + 1;
            while (j < n && A[j] == A[i]) j++;
            printf(" %d x%d", A[i], j - i);
            i = j - 1;
        }
    printf("\n");

    printf("Hashing           :");
    int H[21] = {0};
    for (int i = 0; i < n; i++) H[A[i]]++;
    for (int x = 0; x <= 20; x++) if (H[x] > 1) printf(" %d x%d", x, H[x]);
    printf("\n");

    int B[] = {8, 3, 6, 4, 6, 5, 6, 8, 2, 7};
    printf("Unsorted, O(n^2)  :");
    for (int i = 0; i < n - 1; i++) {
        int count = 1;
        if (B[i] == -1) continue;
        for (int j = i + 1; j < n; j++)
            if (B[i] == B[j]) { count++; B[j] = -1; }
        if (count > 1) printf(" %d x%d", B[i], count);
    }
    printf("\n");
    return 0;
}
