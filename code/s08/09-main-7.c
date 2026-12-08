#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *A = NULL, n = 0, ch, i, j, x;
    do {
        printf("Menu\n1. Create\n2. Get\n3. Set\n4. Display\n5. Exit\n");
        printf("Enter choice: ");
        if (scanf("%d", &ch) != 1) break;
        switch (ch) {
        case 1:
            printf("Enter dimension: ");
            scanf("%d", &n);
            free(A);
            A = malloc(n * (n + 1) / 2 * sizeof(int));
            printf("Enter all elements\n");
            for (i = 1; i <= n; i++)
                for (j = 1; j <= n; j++) {
                    scanf("%d", &x);
                    if (i >= j) A[i * (i - 1) / 2 + j - 1] = x;
                }
            break;
        case 2:
            printf("Enter row and column: ");
            scanf("%d %d", &i, &j);
            printf("M[%d][%d] = %d\n", i, j, i >= j ? A[i * (i - 1) / 2 + j - 1] : 0);
            break;
        case 3:
            printf("Enter row, column, value: ");
            scanf("%d %d %d", &i, &j, &x);
            if (i >= j) A[i * (i - 1) / 2 + j - 1] = x;
            break;
        case 4:
            for (i = 1; i <= n; i++) {
                for (j = 1; j <= n; j++)
                    printf("%d ", i >= j ? A[i * (i - 1) / 2 + j - 1] : 0);
                printf("\n");
            }
            break;
        }
    } while (ch != 5);
    free(A);
    return 0;
}
