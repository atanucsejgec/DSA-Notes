#include <stdio.h>
#include <stdlib.h>

struct Element { int i, j, x; };
struct Sparse { int m, n, num; struct Element *ele; };

void create(struct Sparse *s) {
    scanf("%d%d%d", &s->m, &s->n, &s->num);
    s->ele = (struct Element *)malloc(s->num * sizeof(struct Element));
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

struct Sparse *add(struct Sparse *s1, struct Sparse *s2) {
    if (s1->m != s2->m || s1->n != s2->n)
        return NULL;                       // cannot add
    struct Sparse *sum = (struct Sparse *)malloc(sizeof(struct Sparse));
    sum->ele = (struct Element *)malloc((s1->num + s2->num) * sizeof(struct Element));
    int i = 0, j = 0, k = 0;
    while (i < s1->num && j < s2->num) {
        if (s1->ele[i].i < s2->ele[j].i)
            sum->ele[k++] = s1->ele[i++];
        else if (s1->ele[i].i > s2->ele[j].i)
            sum->ele[k++] = s2->ele[j++];
        else {                                  // same row
            if (s1->ele[i].j < s2->ele[j].j)
                sum->ele[k++] = s1->ele[i++];
            else if (s1->ele[i].j > s2->ele[j].j)
                sum->ele[k++] = s2->ele[j++];
            else {                              // same cell
                sum->ele[k] = s1->ele[i];
                sum->ele[k++].x = s1->ele[i++].x + s2->ele[j++].x;
            }
        }
    }
    for (; i < s1->num; i++) sum->ele[k++] = s1->ele[i];
    for (; j < s2->num; j++) sum->ele[k++] = s2->ele[j];
    sum->m = s1->m;
    sum->n = s1->n;
    sum->num = k;
    return sum;
}

int main(void) {
    struct Sparse s1, s2, *s3;
    create(&s1);
    create(&s2);
    s3 = add(&s1, &s2);
    printf("First matrix\n");  display(s1);
    printf("Second matrix\n"); display(s2);
    if (s3 == NULL) { printf("Dimensions differ\n"); return 1; }
    printf("Sum matrix (%d non-zero)\n", s3->num);
    display(*s3);
    free(s1.ele); free(s2.ele); free(s3->ele); free(s3);
    return 0;
}
