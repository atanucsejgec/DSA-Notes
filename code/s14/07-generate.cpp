#include <iostream>
using namespace std;

struct Node {
    Node *lchild = nullptr;
    int data;
    Node *rchild = nullptr;
    Node(int x) : data(x) {}
};

int searchInorder(const int in[], int s, int e, int key) {
    for (int i = s; i <= e; i++)
        if (in[i] == key) return i;
    return -1;
}

// preIndex walks through preorder once; [s..e] is the current inorder window
Node *generate(const int in[], const int pre[], int s, int e, int &preIndex) {
    if (s > e) return nullptr;
    Node *node = new Node(pre[preIndex++]);        // next preorder value = root
    if (s == e) return node;                       // leaf
    int split = searchInorder(in, s, e, node->data);
    node->lchild = generate(in, pre, s, split - 1, preIndex);
    node->rchild = generate(in, pre, split + 1, e, preIndex);
    return node;
}

void postorder(Node *p) { if (p) { postorder(p->lchild); postorder(p->rchild); cout << p->data << " "; } }
void levelorder(Node *root) {
    Node *Q[100]; int f = 0, r = 0;
    Q[r++] = root;
    while (f < r) {
        Node *p = Q[f++];
        cout << p->data << " ";
        if (p->lchild) Q[r++] = p->lchild;
        if (p->rchild) Q[r++] = p->rchild;
    }
}

int main() {
    int pre[] = {4, 7, 9, 6, 3, 2, 5, 8, 1};
    int in[]  = {7, 6, 9, 3, 4, 5, 8, 2, 1};
    int n = sizeof(in) / sizeof(in[0]), preIndex = 0;
    Node *root = generate(in, pre, 0, n - 1, preIndex);
    cout << "Postorder : "; postorder(root);  cout << endl;
    cout << "Levelorder: "; levelorder(root); cout << endl;
}
