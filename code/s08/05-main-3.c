#include <stdio.h>

int n = 4;

int upperRow(int i, int j) { return n * (i - 1) - (i - 2) * (i - 1) / 2 + (j - i); }
int upperCol(int i, int j) { return j * (j - 1) / 2 + (i - 1); }

int main(void) {
    printf("Row-major indices:\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++)
            if (i <= j) printf("%3d", upperRow(i, j));
            else        printf("  .");
        printf("\n");
    }
    printf("Column-major indices:\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++)
            if (i <= j) printf("%3d", upperCol(i, j));
            else        printf("  .");
        printf("\n");
    }
    return 0;
}
