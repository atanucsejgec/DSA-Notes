#include <stdio.h>

#define N 5
#define K 2

int Index(int i, int j) {
    int d = j - i, start = 0;
    for (int e = -K; e < d; e++)          /* skip the diagonals before d */
        start += N - (e < 0 ? -e : e);
    return start + (i < j ? i : j) - 1;
}

int main(void) {
    for (int i = 1; i <= N; i++) {
        for (int j = 1; j <= N; j++) {
            int d = j - i;
            if (d >= -K && d <= K) printf("%3d", Index(i, j));
            else                   printf("  .");
        }
        printf("\n");
    }
    return 0;
}
