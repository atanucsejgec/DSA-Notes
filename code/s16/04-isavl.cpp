#include <iostream>
#include <cstdlib>
using namespace std;

struct Node {
    int data;
    Node *left, *right;
    Node(int d, Node *l = nullptr, Node *r = nullptr) : data(d), left(l), right(r) {}
};

// returns height (leaf = 1) or -1 if the subtree is not AVL
int check(Node *p, long lo, long hi) {
    if (!p) return 0;
    if (p->data <= lo || p->data >= hi) return -1;      // BST property
    int hl = check(p->left, lo, p->data);
    int hr = check(p->right, p->data, hi);
    if (hl < 0 || hr < 0 || abs(hl - hr) > 1) return -1; // balance property
    return max(hl, hr) + 1;
}

bool isAVL(Node *root) { return check(root, -1000000000L, 1000000000L) >= 0; }

int main() {
    // 20(10, 30(25, 40))  -> AVL
    Node *a = new Node(20, new Node(10), new Node(30, new Node(25), new Node(40)));
    // 30(20(10)) -> left-left chain, bf(30) = 2
    Node *b = new Node(30, new Node(20, new Node(10)));
    // 20(10, 30(15)) -> balanced shape but 15 is on the wrong side
    Node *c = new Node(20, new Node(10), new Node(30, new Node(15)));
    cout << boolalpha << isAVL(a) << " " << isAVL(b) << " " << isAVL(c) << "\n";
    return 0;   // (small demo: nodes not freed)
}
