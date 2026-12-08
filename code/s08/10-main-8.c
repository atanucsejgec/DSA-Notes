#include <stdio.h>
#include <stdlib.h>

struct Matrix { int *A; int n; };

int Stored(int i, int j) { return i >= j; }                 /* lower triangular */
int Index(int i, int j)  { return i * (i - 1) / 2 + j - 1; } /* row-major        */

void Create(struct Matrix *m) {
    int x;
    printf("Enter dimension: ");
    scanf("%d", &m->n);
    free(m->A);
    m->A = malloc(m->n * (m->n + 1) / 2 * sizeof(int));
    printf("Enter all elements\n");
    for (int i = 1; i <= m->n; i++)
        for (int j = 1; j <= m->n; j++) {
            scanf("%d", &x);
            if (Stored(i, j)) m->A[Index(i, j)] = x;
        }
}

int Get(struct Matrix *m, int i, int j) { return Stored(i, j) ? m->A[Index(i, j)] : 0; }

void Set(struct Matrix *m, int i, int j, int x) { if (Stored(i, j)) m->A[Index(i, j)] = x; }

void Display(struct Matrix *m) {
    for (int i = 1; i <= m->n; i++) {
        for (int j = 1; j <= m->n; j++)
            printf("%d ", Get(m, i, j));
        printf("\n");
    }
}

int main(void) {
    struct Matrix m = {NULL, 0};
    int ch, i, j, x;
    do {
        printf("Menu\n1. Create\n2. Get\n3. Set\n4. Display\n5. Exit\n");
        printf("Enter choice: ");
        if (scanf("%d", &ch) != 1) break;
        switch (ch) {
        case 1: Create(&m); break;
        case 2: printf("Enter row and column: ");
                scanf("%d %d", &i, &j);
                printf("M[%d][%d] = %d\n", i, j, Get(&m, i, j));
                break;
        case 3: printf("Enter row, column, value: ");
                scanf("%d %d %d", &i, &j, &x);
                Set(&m, i, j, x);
                break;
        case 4: Display(&m); break;
        }
    } while (ch != 5);
    free(m.A);
    return 0;
}
