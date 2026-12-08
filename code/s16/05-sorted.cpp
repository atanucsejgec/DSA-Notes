#include <iostream>
#include <queue>
using namespace std;

struct Node {
    int data, height = 1;
    Node *left = nullptr, *right = nullptr;
    Node(int d) : data(d) {}
};
int H(Node *p) { return p ? p->height : 0; }
void fix(Node *p) { p->height = max(H(p->left), H(p->right)) + 1; }
Node *rotRight(Node *p) { Node *l = p->left; p->left = l->right; l->right = p; fix(p); fix(l); return l; }
Node *rotLeft(Node *p)  { Node *r = p->right; p->right = r->left; r->left = p; fix(p); fix(r); return r; }

Node *insert(Node *p, int k, int &rot) {
    if (!p) return new Node(k);
    if (k < p->data) p->left = insert(p->left, k, rot);
    else p->right = insert(p->right, k, rot);
    fix(p);
    int bf = H(p->left) - H(p->right);
    if (bf == 2) {
        rot++;
        if (H(p->left->left) < H(p->left->right)) p->left = rotLeft(p->left);   // LR
        return rotRight(p);                                                     // LL
    }
    if (bf == -2) {
        rot++;
        if (H(p->right->right) < H(p->right->left)) p->right = rotRight(p->right); // RL
        return rotLeft(p);                                                         // RR
    }
    return p;
}

int main() {
    Node *root = nullptr;
    int rot = 0;
    for (int k = 1; k <= 7; k++) root = insert(root, k, rot);
    queue<Node *> q;
    q.push(root);
    cout << "level order: ";
    while (!q.empty()) {
        Node *p = q.front(); q.pop();
        cout << p->data << " ";
        if (p->left) q.push(p->left);
        if (p->right) q.push(p->right);
    }
    cout << "\nheight = " << root->height << ", rotations = " << rot << "\n";
    return 0;
}
