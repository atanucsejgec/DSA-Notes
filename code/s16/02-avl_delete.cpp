#include <iostream>
using namespace std;

class Node {
public:
    Node *lchild;
    int data;
    int height;
    Node *rchild;
    Node(int k) : lchild(nullptr), data(k), height(1), rchild(nullptr) {}
};

class AVL {
    Node *root = nullptr;

    static int H(Node *p) { return p ? p->height : 0; }
    static int NodeHeight(Node *p) { return max(H(p->lchild), H(p->rchild)) + 1; }
    static int BalanceFactor(Node *p) { return p ? H(p->lchild) - H(p->rchild) : 0; }

    static Node *LLRotation(Node *p) {           // also used for L0
        Node *pl = p->lchild;
        p->lchild = pl->rchild;
        pl->rchild = p;
        p->height = NodeHeight(p);
        pl->height = NodeHeight(pl);
        return pl;
    }
    static Node *RRRotation(Node *p) {           // also used for R0
        Node *pr = p->rchild;
        p->rchild = pr->lchild;
        pr->lchild = p;
        p->height = NodeHeight(p);
        pr->height = NodeHeight(pr);
        return pr;
    }
    static Node *LRRotation(Node *p) {
        p->lchild = RRRotation(p->lchild);
        return LLRotation(p);
    }
    static Node *RLRotation(Node *p) {
        p->rchild = LLRotation(p->rchild);
        return RRRotation(p);
    }

    static Node *Rebalance(Node *p, bool del) {
        const char *when = del ? "delete" : "insert";
        p->height = NodeHeight(p);
        int bf = BalanceFactor(p);
        if (bf == 2) {
            int c = BalanceFactor(p->lchild);
            cout << "  " << when << ": node " << p->data << " bf=2, left child bf=" << c
                 << " -> " << (c >= 0 ? (del ? (c == 1 ? "L1" : "L0") : "LL") : (del ? "L-1" : "LR"))
                 << " rotation\n";
            return c >= 0 ? LLRotation(p) : LRRotation(p);
        }
        if (bf == -2) {
            int c = BalanceFactor(p->rchild);
            cout << "  " << when << ": node " << p->data << " bf=-2, right child bf=" << c
                 << " -> " << (c <= 0 ? (del ? (c == -1 ? "R-1" : "R0") : "RR") : (del ? "R1" : "RL"))
                 << " rotation\n";
            return c <= 0 ? RRRotation(p) : RLRotation(p);
        }
        return p;
    }

    Node *Insert(Node *p, int key) {
        if (!p) return new Node(key);
        if (key < p->data) p->lchild = Insert(p->lchild, key);
        else if (key > p->data) p->rchild = Insert(p->rchild, key);
        else return p;                           // no duplicates
        return Rebalance(p, false);
    }

    Node *Delete(Node *p, int key) {
        if (!p) return nullptr;                  // key not found
        if (key < p->data) p->lchild = Delete(p->lchild, key);
        else if (key > p->data) p->rchild = Delete(p->rchild, key);
        else {
            if (!p->lchild || !p->rchild) {      // 0 or 1 child: splice out
                Node *child = p->lchild ? p->lchild : p->rchild;
                delete p;
                return child;
            }
            // 2 children: copy from the taller side (like the course)
            if (H(p->lchild) > H(p->rchild)) {
                Node *q = p->lchild;
                while (q->rchild) q = q->rchild; // inorder predecessor
                p->data = q->data;
                p->lchild = Delete(p->lchild, q->data);
            } else {
                Node *q = p->rchild;
                while (q->lchild) q = q->lchild; // inorder successor
                p->data = q->data;
                p->rchild = Delete(p->rchild, q->data);
            }
        }
        return Rebalance(p, true);
    }

    static void Pre(Node *p) {
        if (!p) return;
        cout << p->data << "(" << BalanceFactor(p) << ") ";
        Pre(p->lchild);
        Pre(p->rchild);
    }
    static void Free(Node *p) {
        if (!p) return;
        Free(p->lchild); Free(p->rchild); delete p;
    }

public:
    ~AVL() { Free(root); }
    void insert(int k) { root = Insert(root, k); }
    void remove(int k) { cout << "delete " << k << "\n"; root = Delete(root, k); }
    void print() { cout << "preorder(bf): "; Pre(root); cout << "\n"; }
};

int main() {
    AVL t;
    for (int x : {30, 20, 40, 10, 25}) t.insert(x);
    t.print();
    t.remove(40);      // L0 case
    t.print();
    t.remove(10);      // R1 case
    t.print();
    t.insert(35);
    t.remove(20);      // R-1 case
    t.print();
    return 0;
}
