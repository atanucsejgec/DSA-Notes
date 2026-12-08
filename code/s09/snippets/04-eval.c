int evaluate(struct Poly p, int x) {
    int sum = 0;
    for (int i = 0; i < p.n; i++)
        sum += p.terms[i].coeff * ipow(x, p.terms[i].exp);   // pow() from math.h works with doubles
    return sum;
}
