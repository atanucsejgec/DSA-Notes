#include <stdio.h>
#include <stdlib.h>

struct Term { int coeff, exp; };
struct Poly { int n; struct Term *terms; };

void create(struct Poly *p) {
    printf("Number of terms? ");
    scanf("%d", &p->n);
    p->terms = (struct Term *)malloc(p->n * sizeof(struct Term));
    printf("Enter terms (coeff exp), highest power first:\n");
    for (int i = 0; i < p->n; i++)
        scanf("%d%d", &p->terms[i].coeff, &p->terms[i].exp);
}

void display(struct Poly p) {
    for (int i = 0; i < p.n; i++) {
        if (i > 0) printf(" + ");
        if (p.terms[i].exp == 0)      printf("%d", p.terms[i].coeff);
        else if (p.terms[i].exp == 1) printf("%dx", p.terms[i].coeff);
        else                          printf("%dx^%d", p.terms[i].coeff, p.terms[i].exp);
    }
    printf("\n");
}

int ipow(int x, int e) {
    int r = 1;
    while (e-- > 0) r *= x;
    return r;
}

int evaluate(struct Poly p, int x) {
    int sum = 0;
    for (int i = 0; i < p.n; i++)
        sum += p.terms[i].coeff * ipow(x, p.terms[i].exp);
    return sum;
}

struct Poly *add(struct Poly *p1, struct Poly *p2) {
    struct Poly *sum = (struct Poly *)malloc(sizeof(struct Poly));
    sum->terms = (struct Term *)malloc((p1->n + p2->n) * sizeof(struct Term));
    int i = 0, j = 0, k = 0;
    while (i < p1->n && j < p2->n) {
        if (p1->terms[i].exp > p2->terms[j].exp)
            sum->terms[k++] = p1->terms[i++];
        else if (p1->terms[i].exp < p2->terms[j].exp)
            sum->terms[k++] = p2->terms[j++];
        else {
            sum->terms[k].exp = p1->terms[i].exp;
            sum->terms[k++].coeff = p1->terms[i++].coeff + p2->terms[j++].coeff;
        }
    }
    for (; i < p1->n; i++) sum->terms[k++] = p1->terms[i];
    for (; j < p2->n; j++) sum->terms[k++] = p2->terms[j];
    sum->n = k;
    return sum;
}

int main(void) {
    struct Poly p1, p2, *p3;
    create(&p1);
    create(&p2);
    p3 = add(&p1, &p2);
    printf("p1 = "); display(p1);
    printf("p2 = "); display(p2);
    printf("p1 + p2 = "); display(*p3);
    printf("p1(2) = %d, p2(2) = %d, sum(2) = %d\n",
           evaluate(p1, 2), evaluate(p2, 2), evaluate(*p3, 2));
    free(p1.terms); free(p2.terms); free(p3->terms); free(p3);
    return 0;
}
