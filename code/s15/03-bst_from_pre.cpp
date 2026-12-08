#include <iostream>
#include <stack>
#include <climits>
using namespace std;

class Node {
public:
    Node *lchild = nullptr;
    int data;
    Node *rchild = nullptr;
    Node(int x) : data(x) {}
};

class BST {
    Node *root = nullptr;
    void Inorder(Node *p)  { if (p) { Inorder(p->lchild); cout << p->data << " "; Inorder(p->rchild); } }
    void Postorder(Node *p) { if (p) { Postorder(p->lchild); Postorder(p->rchild); cout << p->data << " "; } }
    void Destroy(Node *p)  { if (p) { Destroy(p->lchild); Destroy(p->rchild); delete p; } }
public:
    ~BST() { Destroy(root); }
    void createFromPreorder(const int pre[], int n) {
        int i = 0;
        root = new Node(pre[i++]);
        Node *p = root, *t;
        stack<Node *> stk;
        while (i < n) {
            if (pre[i] < p->data) {                         // left child
                t = new Node(pre[i++]);
                p->lchild = t;
                stk.push(p);
                p = t;
            } else {
                int upper = stk.empty() ? INT_MAX : stk.top()->data;
                if (pre[i] > p->data && pre[i] < upper) {   // right child
                    t = new Node(pre[i++]);
                    p->rchild = t;
                    p = t;
                } else {                                    // go back up
                    p = stk.top();
                    stk.pop();
                }
            }
        }
    }
    void Inorder()   { Inorder(root);   cout << endl; }
    void Postorder() { Postorder(root); cout << endl; }
};

int main() {
    int pre[] = {30, 20, 10, 15, 25, 40, 50, 45};
    BST b;
    b.createFromPreorder(pre, sizeof(pre) / sizeof(pre[0]));
    cout << "Inorder  : "; b.Inorder();
    cout << "Postorder: "; b.Postorder();
}
