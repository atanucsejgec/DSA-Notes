#include <iostream>
using namespace std;

struct Node { int coeff, exp; Node *next; };

Node *make(initializer_list<pair<int, int>> terms) {   // {coeff, exp}, decreasing exp
    Node *head = nullptr, **tail = &head;
    for (auto [c, e] : terms) { *tail = new Node{c, e, nullptr}; tail = &(*tail)->next; }
    return head;
}

void addTerm(Node *&head, int c, int e) {    // sorted insert, decreasing exp
    Node **pp = &head;
    while (*pp && (*pp)->exp > e) pp = &(*pp)->next;
    if (*pp && (*pp)->exp == e) {
        (*pp)->coeff += c;
        if ((*pp)->coeff == 0) { Node *d = *pp; *pp = d->next; delete d; }
    } else {
        *pp = new Node{c, e, *pp};
    }
}

Node *multiply(Node *p, Node *q) {
    Node *r = nullptr;
    for (Node *a = p; a; a = a->next)
        for (Node *b = q; b; b = b->next)
            addTerm(r, a->coeff * b->coeff, a->exp + b->exp);
    return r;
}

void show(Node *p) {
    for (; p; p = p->next) cout << p->coeff << "x^" << p->exp << (p->next ? " + " : "\n");
}

int main() {
    show(multiply(make({{1, 1}, {1, 0}}), make({{1, 1}, {-1, 0}})));
    show(multiply(make({{2, 2}, {3, 0}}), make({{1, 1}, {4, 0}})));
    return 0;
}
