#include <stdio.h>
#include <stdlib.h>

struct Array { int A[10]; int size; int length; };

void Display(struct Array arr) {
    for (int i = 0; i < arr.length; i++) printf("%d ", arr.A[i]);
    printf("\n");
}
struct Array *Union(struct Array *a, struct Array *b) {
    int i = 0, j = 0, k = 0;
    struct Array *c = (struct Array *)malloc(sizeof(struct Array));
    while (i < a->length && j < b->length) {
        if (a->A[i] < b->A[j])      c->A[k++] = a->A[i++];
        else if (b->A[j] < a->A[i]) c->A[k++] = b->A[j++];
        else { c->A[k++] = a->A[i++]; j++; }       // equal: copy once
    }
    for (; i < a->length; i++) c->A[k++] = a->A[i];
    for (; j < b->length; j++) c->A[k++] = b->A[j];
    c->length = k; c->size = 10;
    return c;
}
struct Array *Intersection(struct Array *a, struct Array *b) {
    int i = 0, j = 0, k = 0;
    struct Array *c = (struct Array *)malloc(sizeof(struct Array));
    while (i < a->length && j < b->length) {
        if (a->A[i] < b->A[j])      i++;
        else if (b->A[j] < a->A[i]) j++;
        else { c->A[k++] = a->A[i++]; j++; }
    }
    c->length = k; c->size = 10;
    return c;
}
struct Array *Difference(struct Array *a, struct Array *b) {   // a - b
    int i = 0, j = 0, k = 0;
    struct Array *c = (struct Array *)malloc(sizeof(struct Array));
    while (i < a->length && j < b->length) {
        if (a->A[i] < b->A[j])      c->A[k++] = a->A[i++];
        else if (b->A[j] < a->A[i]) j++;
        else { i++; j++; }
    }
    for (; i < a->length; i++) c->A[k++] = a->A[i];
    c->length = k; c->size = 10;
    return c;
}

int main(void) {
    struct Array a = {{3, 4, 5, 6, 10}, 10, 5};
    struct Array b = {{2, 4, 5, 7, 12}, 10, 5};
    struct Array *u = Union(&a, &b), *in = Intersection(&a, &b), *d = Difference(&a, &b);
    printf("Union        : "); Display(*u);
    printf("Intersection : "); Display(*in);
    printf("Difference   : "); Display(*d);
    free(u); free(in); free(d);
    return 0;
}
