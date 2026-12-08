#include <stdio.h>
#include <stdlib.h>

struct Element { int i, j, x; };
struct Sparse { int m, n, num; struct Element *ele; };

void create(struct Sparse *s) {
    printf("Enter dimensions: ");
    scanf("%d%d", &s->m, &s->n);
    printf("Number of non-zero: ");
    scanf("%d", &s->num);
    s->ele = (struct Element *)malloc(s->num * sizeof(struct Element));
    printf("Enter non-zero elements (row col value):\n");
    for (int k = 0; k < s->num; k++)
        scanf("%d%d%d", &s->ele[k].i, &s->ele[k].j, &s->ele[k].x);
}

void display(struct Sparse s) {
    int k = 0;
    for (int i = 1; i <= s.m; i++) {
        for (int j = 1; j <= s.n; j++) {
            if (k < s.num && s.ele[k].i == i && s.ele[k].j == j)
                printf("%d ", s.ele[k++].x);
            else
                printf("0 ");
        }
        printf("\n");
    }
}

int main(void) {
    struct Sparse s;
    create(&s);
    display(s);
    free(s.ele);
    return 0;
}
