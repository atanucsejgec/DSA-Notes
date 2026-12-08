#include <iostream>
using namespace std;

struct Node { int data; Node *l, *r; };

bool same(Node *p, Node *q) {
    if (!p || !q) return p == q;          // both NULL → true, one NULL → false
    return p->data == q->data && same(p->l, q->l) && same(p->r, q->r);
}

int main() {
    Node c{3, nullptr, nullptr}, b{2, nullptr, nullptr}, a{1, &b, &c};
    Node z{3, nullptr, nullptr}, y{2, nullptr, nullptr}, x{1, &y, &z};
    Node w{1, &z, &y};                    // children swapped
    cout << boolalpha << same(&a, &x) << " " << same(&a, &w) << endl;
}
