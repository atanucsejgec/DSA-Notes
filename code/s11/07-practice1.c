#include <stdio.h>

struct Node { int coeff, exp; struct Node *next; };

long ipow(long x, int e) {
    long r = 1;
    while (e--) r *= x;
    return r;
}

long Eval(struct Node *p, long x) {
    long val = 0;
    for (; p; p = p->next) val += p->coeff * ipow(x, p->exp);
    return val;
}

int main(void) {
    struct Node t4 = {7, 0, NULL}, t3 = {5, 2, &t4}, t2 = {2, 4, &t3}, t1 = {3, 5, &t2};
    printf("%ld %ld %ld\n", Eval(&t1, 0), Eval(&t1, 1), Eval(&t1, 2));
    return 0;
}
