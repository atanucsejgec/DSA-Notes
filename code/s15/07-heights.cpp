#include <iostream>
#include <algorithm>
using namespace std;

struct Node { int data; Node *l = nullptr, *r = nullptr; Node(int x) : data(x) {} };

Node *ins(Node *p, int k) {
    if (!p) return new Node(k);
    if (k < p->data) p->l = ins(p->l, k);
    else if (k > p->data) p->r = ins(p->r, k);
    return p;
}
int height(Node *p) { return p ? 1 + max(height(p->l), height(p->r)) : 0; }

int main() {
    Node *a = nullptr, *b = nullptr;
    for (int i = 1; i <= 15; i++) a = ins(a, i);
    int order[] = {8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15};
    for (int x : order) b = ins(b, x);
    cout << "sorted order: height " << height(a) << endl;
    cout << "mixed order : height " << height(b) << endl;
}
