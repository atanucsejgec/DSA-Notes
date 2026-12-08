#include <iostream>
#include <stack>
using namespace std;

struct Node { int data; Node *next; };

Node *create(const int A[], int n, Node *tail = nullptr) {   // tail = shared part to attach
    Node *head = nullptr, *last = nullptr;
    for (int i = 0; i < n; i++) {
        Node *t = new Node{A[i], nullptr};
        if (!head) head = last = t; else { last->next = t; last = t; }
    }
    last->next = tail;
    return head;
}

int middle1(Node *p) {
    int n = 0;
    for (Node *q = p; q; q = q->next) n++;
    for (int i = 0; i < (n + 1) / 2 - 1; i++) p = p->next;   // ceil(n/2) - 1 steps
    return p->data;
}

int middle2(Node *p) {
    Node *q = p;
    while (q) {
        q = q->next;
        if (q) q = q->next;
        if (q) p = p->next;
    }
    return p->data;
}

int middle3(Node *p) {
    stack<Node *> s;
    for (; p; p = p->next) s.push(p);
    int pops = s.size() / 2;
    while (pops--) s.pop();
    return s.top()->data;
}

Node *intersection(Node *p, Node *q) {
    stack<Node *> s1, s2;
    for (; p; p = p->next) s1.push(p);
    for (; q; q = q->next) s2.push(q);
    Node *r = nullptr;
    while (!s1.empty() && !s2.empty() && s1.top() == s2.top()) {
        r = s1.top();
        s1.pop(); s2.pop();
    }
    return r;
}

int main() {
    int A[] = {1, 3, 5, 7, 9, 11, 13};
    Node *first = create(A, 7);
    cout << "middle: " << middle1(first) << " " << middle2(first) << " " << middle3(first) << endl;

    Node *join = first->next->next->next;          // node 7
    int B[] = {2, 4};
    Node *second = create(B, 2, join);
    cout << "intersection at " << intersection(first, second)->data << endl;
    return 0;
}
