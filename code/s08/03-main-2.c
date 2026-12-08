#include <stdio.h>
#include <stdlib.h>

struct Matrix {
    int *A;
    int n;
};

/* row-major index of M[i][j], i >= j, 1-based */
int Index(struct Matrix *m, int i, int j) {
    return i * (i - 1) / 2 + j - 1;
}

void Set(struct Matrix *m, int i, int j, int x) {
    if (i >= j)
        m->A[Index(m, i, j)] = x;
}

int Get(struct Matrix m, int i, int j) {
    if (i >= j)
        return m.A[Index(&m, i, j)];
    return 0;
}

void Display(struct Matrix m) {
    for (int i = 1; i <= m.n; i++) {
        for (int j = 1; j <= m.n; j++)
            printf("%d ", Get(m, i, j));
        printf("\n");
    }
}

int main(void) {
    struct Matrix m;
    int x;
    printf("Enter Dimension: ");
    scanf("%d", &m.n);
    m.A = (int *)malloc(m.n * (m.n + 1) / 2 * sizeof(int));

    printf("Enter all elements\n");
    for (int i = 1; i <= m.n; i++)
        for (int j = 1; j <= m.n; j++) {
            scanf("%d", &x);
            Set(&m, i, j, x);
        }

    printf("\nStored array: ");
    for (int k = 0; k < m.n * (m.n + 1) / 2; k++)
        printf("%d ", m.A[k]);
    printf("\n\n");
    Display(m);
    free(m.A);
    return 0;
}
