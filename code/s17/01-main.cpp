#include <iostream>
using namespace std;

enum Color { RED, BLACK };

struct Node {
    int key;
    Color color;
    Node *left, *right, *parent;
    Node(int k) : key(k), color(RED), left(nullptr), right(nullptr), parent(nullptr) {}
};

class RBTree {
    Node *root = nullptr;

    void rotateLeft(Node *x) {          // x's right child y comes up
        Node *y = x->right;
        x->right = y->left;
        if (y->left) y->left->parent = x;
        y->parent = x->parent;
        if (!x->parent) root = y;
        else if (x == x->parent->left) x->parent->left = y;
        else x->parent->right = y;
        y->left = x;
        x->parent = y;
    }
    void rotateRight(Node *x) {         // x's left child y comes up
        Node *y = x->left;
        x->left = y->right;
        if (y->right) y->right->parent = x;
        y->parent = x->parent;
        if (!x->parent) root = y;
        else if (x == x->parent->left) x->parent->left = y;
        else x->parent->right = y;
        y->right = x;
        x->parent = y;
    }
    static bool isRed(Node *n) { return n && n->color == RED; }

    void fixInsert(Node *z) {
        while (isRed(z->parent)) {                  // red-red conflict
            Node *p = z->parent, *g = p->parent;
            Node *u = (p == g->left) ? g->right : g->left;
            if (isRed(u)) {                         // case 1: uncle red -> recolour
                cout << "  recolour at " << g->key << "\n";
                p->color = BLACK; u->color = BLACK; g->color = RED;
                z = g;                              // check again higher up
            } else {                                // case 2: uncle black -> rotate
                if (p == g->left) {
                    if (z == p->right) { cout << "  LR rotation at " << g->key << "\n"; rotateLeft(p); p = z; }
                    else cout << "  LL rotation at " << g->key << "\n";
                    rotateRight(g);
                } else {
                    if (z == p->left) { cout << "  RL rotation at " << g->key << "\n"; rotateRight(p); p = z; }
                    else cout << "  RR rotation at " << g->key << "\n";
                    rotateLeft(g);
                }
                p->color = BLACK; g->color = RED;   // new middle black, sides red
                break;
            }
        }
        root->color = BLACK;                        // root is always black
    }
    void pre(Node *n) {
        if (!n) return;
        cout << n->key << (n->color == RED ? "R " : "B ");
        pre(n->left); pre(n->right);
    }
    int blackHeight(Node *n) {                      // -1 if the rule is broken
        if (!n) return 1;
        int l = blackHeight(n->left), r = blackHeight(n->right);
        if (l < 0 || r < 0 || l != r) return -1;
        return l + (n->color == BLACK);
    }
public:
    void insert(int key) {
        Node *p = nullptr, *t = root;
        while (t) {                                 // normal BST insert
            p = t;
            if (key < t->key) t = t->left;
            else if (key > t->key) t = t->right;
            else return;                            // no duplicates
        }
        Node *z = new Node(key);                    // new node is RED
        z->parent = p;
        if (!p) root = z;
        else if (key < p->key) p->left = z;
        else p->right = z;
        cout << "insert " << key << "\n";
        fixInsert(z);
    }
    void print() { cout << "preorder: "; pre(root); cout << "\n"; }
    int blackHeight() { return blackHeight(root); }
};

int main() {
    RBTree t;
    int keys[] = {10, 18, 7, 15, 16, 30, 25, 40, 60, 2, 1, 70};
    for (int k : keys) t.insert(k);
    t.print();
    cout << "black height = " << t.blackHeight() << "\n";
    return 0;
}
