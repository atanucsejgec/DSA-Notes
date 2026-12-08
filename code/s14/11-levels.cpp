#include <iostream>
#include <queue>
using namespace std;

struct Node { int data; Node *l = nullptr, *r = nullptr; Node(int x) : data(x) {} };

int main() {
    Node *root = new Node(8);
    root->l = new Node(3); root->r = new Node(5);
    root->l->l = new Node(4); root->l->r = new Node(9); root->l->r->r = new Node(6);
    root->r->r = new Node(2); root->r->r->l = new Node(7);

    queue<Node *> q;
    q.push(root);
    int level = 1;
    while (!q.empty()) {
        int sz = q.size();                // exactly the nodes of this level
        cout << "level " << level++ << ":";
        while (sz--) {
            Node *p = q.front(); q.pop();
            cout << " " << p->data;
            if (p->l) q.push(p->l);
            if (p->r) q.push(p->r);
        }
        cout << endl;
    }
}
