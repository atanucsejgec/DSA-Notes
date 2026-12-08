#include <stdio.h>

int main(void) {
    int A[] = {6, 3, 8, 10, 16, 7, 5, 2, 9, 14};
    int n = 10, K = 10;

    printf("Brute force:");
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (A[i] + A[j] == K) printf(" (%d,%d)", A[i], A[j]);
    printf("\n");

    printf("Hashing    :");
    int H[17] = {0};                       // max element is 16
    for (int i = 0; i < n; i++) {
        int need = K - A[i];
        if (need >= 0 && need <= 16 && H[need]) printf(" (%d,%d)", need, A[i]);
        H[A[i]]++;
    }
    printf("\n");

    int S[] = {1, 3, 4, 5, 6, 8, 9, 10, 12, 14};
    printf("Two pointer:");
    int i = 0, j = n - 1;
    while (i < j) {
        if (S[i] + S[j] == K) { printf(" (%d,%d)", S[i], S[j]); i++; j--; }
        else if (S[i] + S[j] < K) i++;
        else j--;
    }
    printf("\n");
    return 0;
}
