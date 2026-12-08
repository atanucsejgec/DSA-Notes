#include <stdio.h>
#include <stdlib.h>

struct Sym { int *A; int n; };

int Index(int i, int j) {          /* lower triangle, row-major */
    if (i < j) { int t = i; i = j; j = t; }   /* use M[j][i] instead */
    return i * (i - 1) / 2 + j - 1;
}

void Set(struct Sym *s, int i, int j, int x) { s->A[Index(i, j)] = x; }
int  Get(struct Sym *s, int i, int j)        { return s->A[Index(i, j)]; }

int main(void) {
    struct Sym s;
    s.n = 4;
    s.A = malloc(s.n * (s.n + 1) / 2 * sizeof(int));
    for (int i = 1; i <= s.n; i++)
        for (int j = 1; j <= i; j++)
            Set(&s, i, j, j + 1);        /* M[i][j] = j+1 for i >= j */
    Set(&s, 1, 4, 9);                    /* also changes M[4][1] */
    for (int i = 1; i <= s.n; i++) {
        for (int j = 1; j <= s.n; j++)
            printf("%d ", Get(&s, i, j));
        printf("\n");
    }
    free(s.A);
    return 0;
}
