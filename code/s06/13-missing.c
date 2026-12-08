#include <stdio.h>

int main(void) {
    // 1) single missing in 1..n, sum method
    int a[] = {1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12};
    int n = 12, sum = 0;
    for (int i = 0; i < 11; i++) sum += a[i];
    printf("Sum method      : missing %d\n", n * (n + 1) / 2 - sum);

    // 2) single missing, index-difference method
    int b[] = {6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17};
    int diff = b[0] - 0;
    for (int i = 0; i < 11; i++)
        if (b[i] - i != diff) { printf("Index method    : missing %d\n", i + diff); break; }

    // 3) multiple missing, sorted
    int c[] = {6, 7, 8, 9, 11, 12, 15, 16, 17, 18, 19};
    diff = c[0] - 0;
    printf("Multiple missing:");
    for (int i = 0; i < 11; i++)
        if (c[i] - i != diff) {
            while (diff < c[i] - i) { printf(" %d", i + diff); diff++; }
        }
    printf("\n");

    // 4) unsorted, using a hash table (bitset)
    int d[] = {3, 7, 4, 9, 12, 6, 1, 11, 2, 10};
    int low = 1, high = 12, H[13] = {0};
    for (int i = 0; i < 10; i++) H[d[i]] = 1;
    printf("Hashing missing :");
    for (int i = low; i <= high; i++) if (H[i] == 0) printf(" %d", i);
    printf("\n");
    return 0;
}
