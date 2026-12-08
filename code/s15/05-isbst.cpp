#include <iostream>
#include <climits>
using namespace std;

struct Node { int data; Node *l, *r; };

// every key in this subtree must lie strictly between lo and hi
bool isBST(Node *p, long lo, long hi) {
    if (!p) return true;
    if (p->data <= lo || p->data >= hi) return false;
    return isBST(p->l, lo, p->data) && isBST(p->r, p->data, hi);
}

int main() {
    Node a{10}, b{20}, c{40}, d{60};
    Node e{15, &a, &b}, f{50, &c, &d}, root{30, &e, &f};
    cout << boolalpha << isBST(&root, LONG_MIN, LONG_MAX) << endl;

    Node x{10}, y{40}, z{50};
    Node w{15, &x, &y}, bad{30, &w, &z};     // 40 under 15, but 40 > 30
    cout << isBST(&bad, LONG_MIN, LONG_MAX) << endl;
}
