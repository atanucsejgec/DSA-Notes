#include <iostream>
#include <queue>
using namespace std;

class Node {
public:
    Node *lchild;
    int data;
    Node *rchild;
    Node(int x) : lchild(nullptr), data(x), rchild(nullptr) {}
};

class Tree {
    Node *root = nullptr;
    void Preorder(Node *p)  { if (p) { cout << p->data << " "; Preorder(p->lchild); Preorder(p->rchild); } }
    void Inorder(Node *p)   { if (p) { Inorder(p->lchild); cout << p->data << " "; Inorder(p->rchild); } }
    void Postorder(Node *p) { if (p) { Postorder(p->lchild); Postorder(p->rchild); cout << p->data << " "; } }
    int Height(Node *p) {
        if (!p) return 0;
        int l = Height(p->lchild), r = Height(p->rchild);
        return (l > r ? l : r) + 1;
    }
    void Destroy(Node *p) { if (p) { Destroy(p->lchild); Destroy(p->rchild); delete p; } }
public:
    ~Tree() { Destroy(root); }            // postorder delete: children before parent
    void Create(const int A[], int n) {  // A = level-order values, -1 = no child
        int k = 0;
        queue<Node *> q;
        root = new Node(A[k++]);
        q.push(root);
        while (!q.empty() && k < n) {
            Node *p = q.front(); q.pop();
            int x = A[k++];
            if (x != -1) { p->lchild = new Node(x); q.push(p->lchild); }
            if (k >= n) break;
            x = A[k++];
            if (x != -1) { p->rchild = new Node(x); q.push(p->rchild); }
        }
    }
    void Preorder()  { Preorder(root); cout << endl; }   // public wrappers
    void Inorder()   { Inorder(root); cout << endl; }
    void Postorder() { Postorder(root); cout << endl; }
    void Levelorder() {
        queue<Node *> q;
        cout << root->data << " ";
        q.push(root);
        while (!q.empty()) {
            Node *p = q.front(); q.pop();
            if (p->lchild) { cout << p->lchild->data << " "; q.push(p->lchild); }
            if (p->rchild) { cout << p->rchild->data << " "; q.push(p->rchild); }
        }
        cout << endl;
    }
    int Height() { return Height(root); }
};

int main() {
    int A[] = {8, 3, 5, 4, 9, -1, 2, -1, -1, -1, 6, 7, -1, -1, -1, -1, -1};
    Tree t;
    t.Create(A, sizeof(A) / sizeof(A[0]));
    cout << "Preorder:   "; t.Preorder();
    cout << "Inorder:    "; t.Inorder();
    cout << "Postorder:  "; t.Postorder();
    cout << "Levelorder: "; t.Levelorder();
    cout << "Height (levels): " << t.Height() << endl;
}
