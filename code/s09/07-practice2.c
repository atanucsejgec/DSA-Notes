#include <stdio.h>
#define R 5
#define C 6

int main(void) {
    int M[R][C] = {{0,0,0,3,0,0},{0,8,0,0,0,10},{0,0,0,0,0,0},{4,0,2,0,0,0},{0,0,0,0,1,0}};
    int A[R * C], JA[R * C], IA[R + 1], num = 0;
    IA[0] = 0;
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++)
            if (M[i][j] != 0) { A[num] = M[i][j]; JA[num] = j + 1; num++; }
        IA[i + 1] = num;
    }
    printf("A : "); for (int k = 0; k < num; k++) printf("%d ", A[k]);  printf("\n");
    printf("JA: "); for (int k = 0; k < num; k++) printf("%d ", JA[k]); printf("\n");
    printf("IA: "); for (int k = 0; k <= R; k++) printf("%d ", IA[k]); printf("\n");
    return 0;
}
